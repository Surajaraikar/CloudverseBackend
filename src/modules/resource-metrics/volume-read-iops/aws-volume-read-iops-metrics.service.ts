import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AwsVolumeReadIOPSMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.VOLUME_READ_IOPS,
      AWS_NAMESPACE.EBS,
      redisService,
      securityService,
    )
  }

  getMetricUnit() {
    return 'Count'
  }
}
