import { GcpBaseMetricsService } from '../base-metrics/gcp-base-metrics.service'
import { Injectable } from '@nestjs/common'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class GcpLoadBalancerRequestByteMetricsService extends GcpBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(
      PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC,
      securityService,
    )
  }
}
