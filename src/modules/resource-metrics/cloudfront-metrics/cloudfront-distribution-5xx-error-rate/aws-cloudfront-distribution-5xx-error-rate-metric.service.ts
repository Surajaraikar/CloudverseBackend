import { Injectable, Logger } from '@nestjs/common'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { SecurityService } from '@modules/security/security.service'
import { AwsCloudFrontBaseMetricService } from '../aws-cloudfront-base-metric.service'

@Injectable()
export class AwsCloudFrontDistribution5xxErrorRateMetricService extends AwsCloudFrontBaseMetricService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC,
      redisService,
      securityService,
    )
    this.logger = new Logger(
      AwsCloudFrontDistribution5xxErrorRateMetricService.name,
    )
  }
}
