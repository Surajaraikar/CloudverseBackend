import _ from 'lodash'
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
export class NetworkTrafficMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(NetworkTrafficMetricsService.name)
  constructor() {
    super([
      PerformanceMetricsTypeEnum.LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC,
      PerformanceMetricsTypeEnum.LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC,
      PerformanceMetricsTypeEnum.LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC,
      PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC,
      PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC,
    ])
  }
  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.NETWORK_TRAFFIC,
      },
    })

    switch (provider) {
      case CloudProvider.AWS: {
        // remove GCP metrics
        metrics = metrics.filter(
          (item) =>
            item.type !==
              PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC &&
            item.type !==
              PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC,
        )
        const transformedMetrics: ThresholdObservationCreateDataInterface[] = []
        for (const metric of metrics) {
          const resourceData = await this.prisma.resourceData.findFirst({
            where: {
              isDeleted: false,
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
            value: metric.avgValue,
            unit: Unit.byteSecond,
            datetime: metric.datetime,
            resourceDataId: resourceData.id,
            thresholdResourceId: thresholdResource.id,
          })
        }
        return transformedMetrics
      }

      case CloudProvider.GCP: {
        // get GCP metrics
        metrics = metrics.filter(
          (item) =>
            item.type ===
              PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC ||
            item.type ===
              PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC,
        )

        const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
          []
        const groupedMetrics = _.groupBy(metrics, (x) => x.cloudId)
        for (const tupple of Object.values(groupedMetrics)) {
          if (tupple.length < 2) continue
          const resourceData = await this.prisma.resourceData.findFirst({
            where: {
              isDeleted: false,
              cloudId: tupple[0].cloudId,
              jobInfo: {
                integrationId: integration.id,
              },
            },
          })

          if (!resourceData) continue

          thresholdObservationData.push({
            value: (tupple[0].avgValue + tupple[1].avgValue) / 2,
            unit: Unit.byteSecond,
            datetime: tupple[0]?.datetime,
            resourceDataId: resourceData.id,
            thresholdResourceId: thresholdResource.id,
          })
        }
        return thresholdObservationData
      }

      default:
        return []
    }
  }
}
