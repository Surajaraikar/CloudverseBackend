import { GCPRecommenderInsightBase } from '../../../../base/gcp-recommender-insight-base.service'
import { ZonesService } from '../../../../../cloud-resources/ce/zones/zones.service'
import { PrismaService } from '../../../../../prisma/prisma.service'
import { GCPRecommenderInsights } from '../../../../../../common/constants/recommenders.constant'
import { Injectable } from '@nestjs/common'
import { SecurityService } from '../../../../../security/security.service'

@Injectable()
export class VmInsightsCpuUsagePredictionGCPService extends GCPRecommenderInsightBase {
  constructor(
    zones: ZonesService,
    prisma: PrismaService,
    securityService: SecurityService,
  ) {
    super(
      prisma,
      zones,
      GCPRecommenderInsights.GCPRecommenderVMInsights.CPU_USAGE_PREDICTION,
      securityService,
    )
  }
}
