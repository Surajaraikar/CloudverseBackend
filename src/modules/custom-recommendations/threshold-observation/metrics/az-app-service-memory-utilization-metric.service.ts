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
export class AzAppServiceMemoryUsageMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(
    AzAppServiceMemoryUsageMetricsService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService

  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.AZURE_APP_SERVICE_MEMORY_PERCENTAGE])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    if (integration.provider !== CloudProvider.AZURE) {
      return []
    }

    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.AZ_APP_SERVICE_MEMORY_UTILIZATION,
      },
    })

    if (!thresholdResource) {
      this.logger.warn('No threshold resource found for APP_SERVICE_MEMORY_UTILIZATION')
      return []
    }

    const cloudIds = metrics.map((metric) => metric.cloudId)
    const plans = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    const planMap = new Map(plans.map((plan) => [plan.cloudId, plan]))

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = metrics
      .map((metric) => {
        const plan = planMap.get(metric.cloudId)
        if (!plan) {
          this.logger.warn(`No matching App Service Plan for cloudId: ${metric.cloudId}`)
          return null
        }

        return {
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: plan.id,
          thresholdResourceId: thresholdResource.id,
          cloudId: metric.cloudId,
        }
      })
      .filter(Boolean)

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      app_service_memory_utilization: item.value,
    }))

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'app_service_memory_utilization',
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
