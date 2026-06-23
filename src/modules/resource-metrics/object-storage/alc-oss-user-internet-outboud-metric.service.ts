import { Injectable } from '@nestjs/common'
import { AlcBaseMetricsService } from '../base-metrics/alc-base-metrics.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import * as alcUtil from '../../../utils/alc.utils'
import _ from 'lodash'
import { GetCallerIdentityResponseBody } from '@alicloud/sts20150401'

@Injectable()
export class AlcOSSUserInternetOutboundMetricsService extends AlcBaseMetricsService {
  // constructor(securityService: SecurityService) {
  //   super(
  //     ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND,
  //     AlcMetricNameSpaceEnum.OSS,
  //     securityService,
  //   )
  // }

  async extraParamsInput(decryptedCredentials?: any) {
    const credential = _.cloneDeep(decryptedCredentials)
    const identity = await alcUtil.getIdentity(credential)
    if (!_.isEmpty(identity)) {
      const { accountId } = identity as GetCallerIdentityResponseBody
      return {
        dimensions: {
          userId: accountId,
        },
      }
    }

    return {}
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    if (rawData.length) {
      console.log(43, rawData)
      const result = rawData.map((data) => {
        return {
          type: this.performanceMetricType,
          regionId: data.region,
          cloudId: data.BucketName,
          datetime: new Date(data.timestamp),
          avgValue: data.Value,
          minValue: data.Value,
          maxValue: data.Value,
          unit: this.getUnit(),
          jobInfoId,
        }
      })
      return result
    }
    return []
  }
}
