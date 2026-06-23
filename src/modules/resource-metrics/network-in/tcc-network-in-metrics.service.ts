import { PerformanceMetricsTypeEnum } from '../../../@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { TccBaseMetricsService } from '@modules/resource-metrics/base-metrics/tcc-base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class TccNetworkInMetricsService extends TccBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.NETWORK_IN, securityService)
  }
}
