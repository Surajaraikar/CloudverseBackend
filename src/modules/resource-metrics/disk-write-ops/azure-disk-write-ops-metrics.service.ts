import { Injectable } from '@nestjs/common'
import { AzureBaseMetricsService } from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { PrismaService } from '../../prisma/prisma.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AzureDiskWriteOpsMetricsService extends AzureBaseMetricsService {
  constructor(
    prisma: PrismaService,
    protected readonly securityService: SecurityService,
  ) {
    super(prisma, AZURE_METRIC_NAMES.DISK_WRITE_OPS, securityService)
  }
}
