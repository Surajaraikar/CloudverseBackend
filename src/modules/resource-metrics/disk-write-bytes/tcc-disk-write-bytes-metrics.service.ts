import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { TccBaseMetricsService } from '@modules/resource-metrics/base-metrics/tcc-base-metrics.service'
import { Injectable } from '@nestjs/common'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class TccDiskWriteBytesMetricsService extends TccBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.DISK_WRITE_BYTES, securityService)
  }
}
