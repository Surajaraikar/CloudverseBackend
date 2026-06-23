import { Injectable } from '@nestjs/common'
import { AzureBaseMetricsService } from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AzureVolumeWriteBytesMetricsService extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      prisma,
      AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_BYTES,
      securityService,
    )
  }
}
