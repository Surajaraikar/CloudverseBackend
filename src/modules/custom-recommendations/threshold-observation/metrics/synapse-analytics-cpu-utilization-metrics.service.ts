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
export class SynapseAnalyticsCpuUtilizationMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(
    SynapseAnalyticsCpuUtilizationMetricsService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService
  
  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.SYNAPSE_ANALYTICS_CPU_UTILIZATION_METRIC])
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
        type: ThresholdResourceEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS_CPU_UTILIZATION,
      },
    })

    if (!thresholdResource) {
      this.logger.warn(
        `Threshold resource not found for UNDERUTILIZED_SYNAPSE_ANALYTICS_CPU_UTILIZATION`,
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
            `No matching Synapse Analytics SQL pool found for cloudId: ${metric.cloudId}`,
          )
          return null
        }
        return {
          value: metric.avgValue,
          unit: Unit.percent,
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
      synapse_analytics_cpu_utilization: item.value,
    }))
    
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'synapse_analytics_cpu_utilization',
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