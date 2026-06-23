import { GcpBaseMetricsService } from '../base-metrics/gcp-base-metrics.service'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SecurityService } from '../../security/security.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class GcpMemoryUsageService extends GcpBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.MEMORY_USAGE, securityService)
  }
}
