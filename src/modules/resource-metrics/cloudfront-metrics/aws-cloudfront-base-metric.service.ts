import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AwsBaseMetricsService } from '../base-metrics/aws-base-metrics.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { SecurityService } from '@modules/security/security.service'
import { DescribeRegionsCommandOutput } from '@aws-sdk/client-ec2'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class AwsCloudFrontBaseMetricService extends AwsBaseMetricsService {
  constructor(
    metricTypeName: ResourceTypeEnum,
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      metricTypeName,
      AWS_NAMESPACE.CLOUDFRONT,
      redisService,
      securityService,
    )
  }
  protected async getActiveRegions(
    _credentials: CipherData,
  ): Promise<DescribeRegionsCommandOutput> {
    // ? See "Note" in ref link: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/programming-cloudwatch-metrics.html?#cloudfront-metrics-global-values
    const region = 'us-east-1' // To get the CloudFront metrics from the CloudWatch API, you must use the US East (N. Virginia) Region (us-east-1).

    return { Regions: [{ RegionName: region }], $metadata: {} }
  }
}
