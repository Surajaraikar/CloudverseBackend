import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { TccBaseMetricsService } from '@modules/resource-metrics/base-metrics/tcc-base-metrics.service'
import { Injectable } from '@nestjs/common'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class TccVolumeWriteBytesMetricsService extends TccBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES, securityService)
  }
}
