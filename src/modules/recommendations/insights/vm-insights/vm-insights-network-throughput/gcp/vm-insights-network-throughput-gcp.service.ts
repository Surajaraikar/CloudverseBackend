import { Injectable } from '@nestjs/common'
import { GCPRecommenderInsightBase } from '../../../../base/gcp-recommender-insight-base.service'
import { ZonesService } from '../../../../../cloud-resources/ce/zones/zones.service'
import { PrismaService } from '../../../../../prisma/prisma.service'
import { GCPRecommenderInsights } from '../../../../../../common/constants/recommenders.constant'
import { SecurityService } from '../../../../../security/security.service'

@Injectable()
export class VmInsightsNetworkThroughputGCPService extends GCPRecommenderInsightBase {
  constructor(
    zones: ZonesService,
    prisma: PrismaService,
    securityService: SecurityService,
  ) {
    super(
      prisma,
      zones,
      GCPRecommenderInsights.GCPRecommenderVMInsights.NETWORK_THROUGHPUT,
      securityService,
    )
  }
}
