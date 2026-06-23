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
export class DatabricksClusterMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(DatabricksClusterMetricsService.name)

  constructor(
    protected readonly dataWarehouse: DataWarehouseService,
  ) {
    super([
      PerformanceMetricsTypeEnum.DATABRICKS_CLUSTER_UTILIZATION_METRIC,
      PerformanceMetricsTypeEnum.DATABRICKS_CLUSTER_IDLE_MINUTES_METRIC,
    ])
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    if (
      ![CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP].includes(
        integration.provider,
      )
    ) {
      return []
    }

    const [underutilizedResource, idleResource] = await Promise.all([
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.UNDERUTILIZED_DATABRICKS_CLUSTER_UTIL,
        },
      }),
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.IDLE_DATABRICKS_CLUSTER_IDLE_MINUTES,
        },
      }),
    ])

    if (!underutilizedResource && !idleResource) {
      this.logger.warn(
        'No threshold resources found for Databricks cluster metrics',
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

    const instanceMap = new Map(resourceDataRows.map((rd) => [rd.cloudId, rd]))

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []

    for (const metric of metrics) {
      const instance = instanceMap.get(metric.cloudId)
      if (!instance) {
        this.logger.warn(
          `No matching resourceData found for Databricks cluster cloudId: ${metric.cloudId}`,
        )
        continue
      }

      if (
        metric.type ===
        PerformanceMetricsTypeEnum.DATABRICKS_CLUSTER_UTILIZATION_METRIC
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
        PerformanceMetricsTypeEnum.DATABRICKS_CLUSTER_IDLE_MINUTES_METRIC
      ) {
        if (!idleResource) continue

        observations.push({
          value: metric.avgValue,
          unit: Unit.minute,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: idleResource.id,
          cloudId: metric.cloudId,
        })
      }
    }

    const dwhRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      databricks_cluster_utilization_percent:
        item.thresholdResourceId === underutilizedResource?.id
          ? item.value
          : null,
      databricks_cluster_idle_minutes:
        item.thresholdResourceId === idleResource?.id ? item.value : null,
    }))

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dwhRows,
      'databricks_cluster_metrics',
    )

    return observations.map((item) => ({
      value: item.value,
      unit: item.unit,
      datetime: item.datetime,
      resourceDataId: item.resourceDataId,
      thresholdResourceId: item.thresholdResourceId,
    }))
  }
}