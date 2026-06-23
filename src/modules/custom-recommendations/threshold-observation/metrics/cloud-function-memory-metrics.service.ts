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
export class CloudFunctionMemoryUtilizationMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(CloudFunctionMemoryUtilizationMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService

  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.LAMBDA_MEMORY_UTILIZATION_METRIC,
      PerformanceMetricsTypeEnum.GCF_MEMORY_UTILIZATION_METRIC,
      PerformanceMetricsTypeEnum.AZURE_FUNCTION_MEMORY_UTILIZATION_METRIC,
    ])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider

    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.UNDERUTILIZED_CLOUD_FUNCTION_MEMORY_UTILIZATION,
      },
    })
    if (!thresholdResource) {
      this.logger.warn('No threshold resource found for Cloud Function memory utilization!')
      return []
    }

    const cloudIds = metrics.map((m) => m.cloudId)
    const functions = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: { integrationId: integration.id },
      },
    })
    
    const funcMap = new Map(functions.map(f => [f.cloudId, f]))
    const resourceDataMap = new Map(functions.map(f => [f.id, f]))
    
    const observations: ThresholdObservationCreateDataInterface[] = metrics
      .map((metric) => {
        const func = funcMap.get(metric.cloudId)
        if (!func) {
          this.logger.warn(`No function found for cloudId: ${metric.cloudId}`)
          return null
        }
        return {
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: func.id,
          thresholdResourceId: thresholdResource.id,
        }
      })
      .filter(Boolean)
    
    const rows = observations.map(item => ({
        cloudId: resourceDataMap.get(item.resourceDataId)?.cloudId || '',
        datetime: item.datetime,
        serverless_function_memory_utilization: item.value,
    }))
    await this.syncToDataWarehouse(this.dataWarehouse, rows, 'serverless_function_memory_utilization')    

    return observations
  }
}