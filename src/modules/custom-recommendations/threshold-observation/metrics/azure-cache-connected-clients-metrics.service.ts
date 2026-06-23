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
export class AzureCacheConnectedClientsMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(
    AzureCacheConnectedClientsMetricsService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService
  
  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.AZURE_CACHE_CONNECTED_CLIENTS_METRIC])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    if (![CloudProvider.AZURE].includes(provider)) {
      return []
    }

    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.UNDERUTILIZED_AZURE_CACHE_CONNECTED_CLIENTS,
      },
    })

    if (!thresholdResource) {
      this.logger.warn(
        `Threshold resource not found for type: UNDERUTILIZED_AZURE_CACHE_CONNECTED_CLIENTS`,
      )
      return []
    }
    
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
        return {
          value: metric.avgValue,
          unit: Unit.count,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: thresholdResource.id,
          cloudId: metric.cloudId,
        }
      })
      .filter(Boolean)

    if (observations.length === 0) {
      this.logger.warn('No observations created for Azure Cache Connected Clients metrics')
      return []
    }

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      azure_cache_connected_clients: item.value,
    }))
    
    try {
      await this.syncToDataWarehouse(
        this.dataWarehouse,
        dataWarehouseRows,
        'azure_cache_connected_clients',
      )
    } catch (error) {
      this.logger.error(
        `Failed to sync Azure Cache Connected Clients metrics to data warehouse: ${error.message}`,
      )
    }

    const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
      observations.map((item) => ({
        value: item.value,
        unit: item.unit,
        datetime: item.datetime,
        resourceDataId: item.resourceDataId,
        thresholdResourceId: item.thresholdResourceId,
      }))
    
    this.logger.log(
      `Successfully transformed ${thresholdObservationData.length} Azure Cache Connected Clients observations`,
    )
    
    return thresholdObservationData
  }
}