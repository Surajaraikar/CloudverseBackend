import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { AzureBaseMetricsService } from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AzureLoadBalancerSnatConnectionCount extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      prisma,
      AZURE_METRIC_NAMES.LOAD_BALANCER_SNAT_CONNECTION_COUNT,
      securityService,
      'average',
    )
  }
}
