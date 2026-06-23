import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { Injectable } from '@nestjs/common'
import { GcpBaseMetricsService } from '@modules/resource-metrics/base-metrics/gcp-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class GcpDiskUsedPercentMetricsService extends GcpBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.DISK_USED_PERCENT, securityService)
  }
}
