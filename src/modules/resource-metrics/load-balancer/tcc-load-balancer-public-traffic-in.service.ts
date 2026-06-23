import { Injectable } from '@nestjs/common'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { TccBaseMetricsService } from '../base-metrics/tcc-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class TccLoadBalancerPublicTrafficInMetricsService extends TccBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
      securityService,
    )
  }
}
