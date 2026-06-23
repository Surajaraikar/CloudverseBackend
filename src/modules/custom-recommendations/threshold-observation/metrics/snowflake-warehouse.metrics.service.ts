import { Injectable, Logger } from '@nestjs/common'
import { Unit } from '@common/enums/metric-unit.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdObservationCreateDataInterface } from '@modules/custom-recommendations/interfaces/ThresholdObservationData.interface'
import {
  CloudProvider,
  Integration,
  ResourceMetricsDaily,
  PerformanceMetricsTypeEnum,
} from '@prisma/client'
import { BaseMetricsService } from '../../base/base-metrics.service'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'

@Injectable()
export class SnowflakeWarehouseMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(SnowflakeWarehouseMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService

  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.SNOWFLAKE_WAREHOUSE_LOAD_METRIC,
      PerformanceMetricsTypeEnum.SNOWFLAKE_WAREHOUSE_IDLE_METRIC,
    ])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {

    const provider = integration.provider
    if (
      ![CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP].includes(
        provider,
      )
    ) {
      return []
    }

    const [
      underutilizedResource,
      idleResource,
    ] = await Promise.all([
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.UNDERUTILIZED_SF_WAREHOUSE_LOAD,
        },
      }),
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.IDLE_SF_WAREHOUSE_IDLE_SECONDS,
        },
      }),
    ])

    if (!underutilizedResource && !idleResource) {
      this.logger.warn(
        'No threshold resources found for Snowflake warehouse metrics',
      )
      return []
    }

    const cloudIds = metrics.map((m) => m.cloudId)
    const resourceDataRows = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    const instanceMap = new Map(
      resourceDataRows.map((rd) => [rd.cloudId, rd]),
    )

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []

    for (const metric of metrics) {
      const instance = instanceMap.get(metric.cloudId)
      if (!instance) {
        this.logger.warn(
          `No matching resourceData found for Snowflake warehouse cloudId: ${metric.cloudId}`,
        )
        continue
      }

      if (
        metric.type ===
        PerformanceMetricsTypeEnum.SNOWFLAKE_WAREHOUSE_LOAD_METRIC
      ) {
        if (!underutilizedResource) continue

        observations.push({
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: underutilizedResource.id,
          cloudId: metric.cloudId,
        })
      }

      if (
        metric.type ===
        PerformanceMetricsTypeEnum.SNOWFLAKE_WAREHOUSE_IDLE_METRIC
      ) {
        if (!idleResource) continue

        const unitForIdle =
          metric.unit ?? Unit.second

        observations.push({
          value: metric.avgValue,
          unit: unitForIdle,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: idleResource.id,
          cloudId: metric.cloudId,
        })
      }
    }

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      sf_warehouse_load_percent:
        item.thresholdResourceId === underutilizedResource?.id
          ? item.value
          : null,
      sf_warehouse_idle_value:
        item.thresholdResourceId === idleResource?.id ? item.value : null,
    }))

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'snowflake_warehouse_metrics',
    )

    const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
      observations.map((item) => ({
        value: item.value,
        unit: item.unit,
        datetime: item.datetime,
        resourceDataId: item.resourceDataId,
        thresholdResourceId: item.thresholdResourceId,
      }))

    return thresholdObservationData
  }
}