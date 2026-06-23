import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class NatGatewayBytesOutToDestinationMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC,
      AWS_NAMESPACE.NAT_GATEWAY,
      redisService,
      securityService,
    )
  }
}
