import { GcpBaseMetricsService } from '../base-metrics/gcp-base-metrics.service'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SecurityService } from '../../security/security.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class GcpNetworkOutMetricsService extends GcpBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.NETWORK_OUT, securityService)
  }
}
