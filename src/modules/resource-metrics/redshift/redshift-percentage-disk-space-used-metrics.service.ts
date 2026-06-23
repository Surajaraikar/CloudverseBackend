import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'

import { Injectable } from '@nestjs/common'

import { SecurityService } from '../../security/security.service'

@Injectable()
export class RedshiftPercentageDiskSpaceUsedMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC,
      AWS_NAMESPACE.REDSHIFT,
      redisService,
      securityService,
    )
  }
}
