import _ from 'lodash'
import { Injectable, Logger } from '@nestjs/common'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdObservationCreateDataInterface } from '@modules/custom-recommendations/interfaces/ThresholdObservationData.interface'
import {
  CloudProvider,
  Integration,
  PerformanceMetricsTypeEnum,
  ResourceMetricsDaily,
} from '@prisma/client'
import { BaseMetricsService } from '../../base/base-metrics.service'
import { Unit } from '@common/enums/metric-unit.enum'

@Injectable()
export class VolumeIOPSPercentMetricsService extends BaseMetricsService {
  protected logger = new Logger(VolumeIOPSPercentMetricsService.name)
  constructor() {
    super([
      PerformanceMetricsTypeEnum.VOLUME_READ_IOPS_PERCENT,
      PerformanceMetricsTypeEnum.VOLUME_WRITE_IOPS_PERCENT,
    ])
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.UNDERUTILIZED_VOLUME_IOPS_PERCENT,
      },
    })

    switch (provider) {
      case CloudProvider.AWS:
      case CloudProvider.AZURE: {
        const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
          []
        const groupedMetrics = _.groupBy(metrics, (x) => x.cloudId)
        for (const tupple of Object.values(groupedMetrics)) {
          if (tupple.length < 2) continue

          const instance = await this.prisma.resourceData.findFirst({
            where: {
              isDeleted: false,
              cloudId: tupple[0].cloudId,
              jobInfo: {
                integrationId: integration.id,
              },
            },
          })

          if (!instance) continue

          thresholdObservationData.push({
            value: (tupple[0].avgValue + tupple[1].avgValue) / 2,
            unit: Unit.percent,
            datetime: tupple[0]?.datetime,
            resourceDataId: instance.id,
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
