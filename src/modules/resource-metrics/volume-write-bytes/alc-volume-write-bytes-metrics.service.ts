import _ from 'lodash'
import { Integration } from '@prisma/client'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Injectable, Logger } from '@nestjs/common'
import { AlcClient } from '@utils/alc.utils'
import {
  AlcBaseMetricsService,
  AlcMetricNameSpaceEnum,
} from '../base-metrics/alc-base-metrics.service'
import * as $Ecs20140526 from '@alicloud/ecs20140526'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { PERIOD_ENUM } from '../base-metrics/base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class AlcVolumeWriteBytesMetricsService extends AlcBaseMetricsService {
  logger = new Logger(AlcVolumeWriteBytesMetricsService.name)
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.VOLUME_WRITE_BYTES,
      AlcMetricNameSpaceEnum.ESC,
      securityService,
    )
  }

  async getMetricData(
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto,
  ) {
    const { credentials, id } = integration
    const resourceData = await this.prisma.resourceData.groupBy({
      by: ['cloudId', 'regionId'],
      where: {
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_VOLUME,
          },
          integrationId: id,
        },
      },
    })

    return await this.getVolumeMetric(
      credentials as CipherData,
      options,
      resourceData,
    )
  }

  async getVolumeMetric(
    credentials: CipherData,
    options: SyncPerformanceMetricsOptionsDto,
    resourceData: any[],
  ) {
    let metrics = []
    if (resourceData.length) {
      for (let i = 0; i < resourceData.length; i++) {
        try {
          const cloudData = resourceData[i]
          const cloudId = cloudData.cloudId
          const client = await this.getClient(credentials)
          const [startParam, end, period] =
            this.buildParamsGetMetricStatisticsCommandInput(options)
          let start = startParam
          // Metrics Volume get max 400 data
          // Max 15days for hourly period
          if (period == PERIOD_ENUM.HOURLY) {
            const days = end.diff(start, 'days')
            if (+days > 15) {
              const oldEnd = _.cloneDeep(end)
              start = oldEnd.subtract(15, 'days').startOf('hour')
            }
          }

          const describeRequest =
            new $Ecs20140526.DescribeDiskMonitorDataRequest({
              diskId: cloudId,
              startTime: start.format(DATE_FORMAT.FULL_JS),
              endTime: end.format(DATE_FORMAT.FULL_JS),
              period,
            })

          const result = await client.describeDiskMonitorDataWithOptions(
            describeRequest,
            this.runtime,
          )

          let data = result.body.monitorData.diskMonitorData
          data = data.map((item) => {
            item.regionId = cloudData.regionId
            item.cloudId = cloudId
            return item
          })
          metrics = [...metrics, ...data]
        } catch (e) {
          this.logger.error(
            `[${this.performanceMetricType}] Failed : ${e.message}`,
          )
        }
      }
    }
    return metrics
  }

  async getClient(credentials: CipherData) {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    decryptedCredentials.endpoint = `ecs-cn-hangzhou.aliyuncs.com`
    return new AlcClient(decryptedCredentials).ESCInstance()
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    if (rawData.length) {
      const result = rawData.map((data) => {
        return {
          type: this.performanceMetricType,
          regionId: data.regionId,
          cloudId: data.cloudId,
          datetime: new Date(data.timeStamp),
          avgValue: data.BPSWrite,
          minValue: 0,
          maxValue: 0,
          unit: this.getUnit(),
          jobInfoId,
        }
      })
      return result
    }
    return []
  }
}
