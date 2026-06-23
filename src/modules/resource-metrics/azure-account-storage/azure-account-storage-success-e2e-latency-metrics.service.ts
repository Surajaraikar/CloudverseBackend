import { AzureBaseMetricsService } from '../base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AzureAccountStorageSuccessE2eLatencyMetricsService extends AzureBaseMetricsService {
  constructor(
    prisma: PrismaService,
    protected readonly securityService: SecurityService,
  ) {
    super(
      prisma,
      AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_E2E_LATENCY,
      securityService,
    )
  }
}
