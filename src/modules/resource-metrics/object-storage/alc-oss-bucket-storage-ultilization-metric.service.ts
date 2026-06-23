import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import { SecurityService } from '../../security/security.service'
import {
  AlcBaseMetricsService,
  AlcMetricNameSpaceEnum,
} from '../base-metrics/alc-base-metrics.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'

@Injectable()
export class AlcOSSBucketStorageUltilizationMetricsService extends AlcBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION,
      AlcMetricNameSpaceEnum.OSS,
      securityService,
    )
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    if (rawData.length) {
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
