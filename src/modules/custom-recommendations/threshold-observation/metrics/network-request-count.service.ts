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

@Injectable()
export class NetworkRequestCountMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(NetworkRequestCountMetricsService.name)
  constructor() {
    super([
      PerformanceMetricsTypeEnum.LOAD_BALANCER_APPLICATION_AWS_REQUEST_COUNT_METRIC,
    ])
  }
  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.NETWORK_REQUEST_COUNT,
      },
    })

    switch (provider) {
      case CloudProvider.AWS: {
        const transformedMetrics: ThresholdObservationCreateDataInterface[] = []
        for (const metric of metrics) {
          const resourceData = await this.prisma.resourceData.findFirst({
            where: {
              cloudId: metric.cloudId,
              jobInfo: {
                integrationId: integration.id,
              },
            },
          })
          if (!resourceData) {
            this.logger.warn(
              `Not found resourceData for metric.cloudId: ${metric.cloudId}`,
            )
            continue
          }
          transformedMetrics.push({
            value: metric.totalValue,
            unit: Unit.count,
            datetime: metric.datetime,
            resourceDataId: resourceData.id,
            thresholdResourceId: thresholdResource.id,
          })
        }
        return transformedMetrics
      }

      default:
        return []
    }
  }
}
