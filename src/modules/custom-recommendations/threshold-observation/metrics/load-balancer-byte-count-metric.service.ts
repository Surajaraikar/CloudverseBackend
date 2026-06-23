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

export class LoadBalancerByteCountMetricService extends BaseMetricsService {
  protected readonly logger = new Logger(
    LoadBalancerByteCountMetricService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC])
    this.dataWarehouse = dataWarehouse
  }
  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider

    if (
      ![CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE].includes(
        provider,
      )
    ) {
      return []
    }
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.LOAD_BALANCER_BYTE,
      },
    })

    const cloudIds = metrics.map((metric) => metric.cloudId)
    const instances = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    const instanceMap = new Map(
      instances.map((instance) => [instance.cloudId, instance]),
    )

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = metrics
      .map((metric) => {
        const instance = instanceMap.get(metric.cloudId)
        if (!instance) {
          this.logger.warn(
            `No matching instance found for cloudId: ${metric.cloudId}`,
          )
          return null
        }
        const intervalSeconds = 24 * 60 * 60  
        // Use avgValue if available, otherwise calculate average from totalValue
        const connectionValue = metric.avgValue || (metric.totalValue / intervalSeconds)
        
        return {
          value: connectionValue,
          unit: Unit.byteSecond,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: thresholdResource.id,
          cloudId: metric.cloudId,
        }
      })
      .filter(Boolean)

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      rds_database_connections: item.value,
    }))
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'load_balancer_byte',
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
