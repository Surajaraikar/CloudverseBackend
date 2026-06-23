import { Injectable } from '@nestjs/common'
import { GcpRecommenderIds } from '../../../../common/constants/recommenders.constant'
import { PrismaService } from '../../../prisma/prisma.service'
import { ZonesService } from '../../../cloud-resources/ce/zones/zones.service'
import { SecurityService } from '../../../security/security.service'
import { GcpRecommenderBase } from '../../base/gcp-recommender.base'
@Injectable()
export class GcpRightSizingVmRecommendationService extends GcpRecommenderBase {
  constructor(
    prisma: PrismaService,
    zone: ZonesService,
    securityService: SecurityService,
  ) {
    super(prisma, securityService, zone, GcpRecommenderIds.MACHINE_TYPE)
  }
}
