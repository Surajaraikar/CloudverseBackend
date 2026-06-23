import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'

@Injectable()
export class AwsDiskThroughputMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.DISK_THROUGHPUT,
      AWS_NAMESPACE.EBS,
      redisService,
      securityService,
    )
  }

  transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    return Promise.resolve(
      rawData.map((data) => ({
        type: this.performanceMetricType,
        regionId: data.Region,
        cloudId: data.cloudId,
        datetime: new Date(data.Timestamp),
        avgValue: 100 - data.Average,
        minValue: 100 - data.Minimum,
        maxValue: 100 - data.Maximum,
        totalValue: data?.Sum,
        unit: this.getUnit(data.Unit),
        jobInfoId,
      })),
    )
  }
}
