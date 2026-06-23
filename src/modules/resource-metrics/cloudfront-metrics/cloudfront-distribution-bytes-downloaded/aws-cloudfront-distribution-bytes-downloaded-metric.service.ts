import { Injectable, Logger } from '@nestjs/common'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { SecurityService } from '@modules/security/security.service'
import { AwsCloudFrontBaseMetricService } from '../aws-cloudfront-base-metric.service'

@Injectable()
export class AwsCloudFrontDistributionBytesDownloadedMetricService extends AwsCloudFrontBaseMetricService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC,
      redisService,
      securityService,
    )
    this.logger = new Logger(
      AwsCloudFrontDistributionBytesDownloadedMetricService.name,
    )
  }
}
