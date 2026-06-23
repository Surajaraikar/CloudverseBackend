import { AzureBaseMetricsService } from '../base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AzureNetworkOutMetricsService extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(prisma, AZURE_METRIC_NAMES.NETWORK_OUT_TOTAL, securityService)
  }
}
