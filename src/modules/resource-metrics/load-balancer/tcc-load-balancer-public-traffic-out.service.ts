import { Injectable } from '@nestjs/common'
import { TccBaseMetricsService } from '@modules/resource-metrics/base-metrics/tcc-base-metrics.service'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class TccLoadBalancerPublicTrafficOutMetricsService extends TccBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
      securityService,
    )
  }
}
