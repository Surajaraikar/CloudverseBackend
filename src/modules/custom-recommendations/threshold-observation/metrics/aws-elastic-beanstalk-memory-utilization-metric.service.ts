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
export class AwsElasticBeanstalkMemoryUsageMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(
    AwsElasticBeanstalkMemoryUsageMetricsService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService

  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    if (integration.provider !== CloudProvider.AWS) {
      return []
    }

    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION,
      },
    })

    if (!thresholdResource) {
      this.logger.warn('No threshold resource found for AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION')
      return []
    }

    const cloudIds = metrics.map((metric) => metric.cloudId)
    const applications = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    const applicationMap = new Map(applications.map((app) => [app.cloudId, app]))

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = metrics
      .map((metric) => {
        const application = applicationMap.get(metric.cloudId)
        if (!application) {
          this.logger.warn(`No matching Elastic Beanstalk Application for cloudId: ${metric.cloudId}`)
          return null
        }

        return {
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: application.id,
          thresholdResourceId: thresholdResource.id,
          cloudId: metric.cloudId,
        }
      })
      .filter(Boolean)

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      elastic_beanstalk_memory_utilization: item.value,
    }))

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'elastic_beanstalk_memory_utilization',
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
