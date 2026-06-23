import { GcpRecommenderIds } from '../../../../common/constants/recommenders.constant'
import { ZonesService } from '../../../cloud-resources/ce/zones/zones.service'
import { Injectable } from '@nestjs/common'
import { GcpRecommenderBase } from '../../base/gcp-recommender.base'
import { PrismaService } from '../../../prisma/prisma.service'
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class GcpIdleVmRecommendationService extends GcpRecommenderBase {
  constructor(
    prisma: PrismaService,
    zone: ZonesService,
    securityService: SecurityService,
  ) {
    super(prisma, securityService, zone, GcpRecommenderIds.IDLE_VM)
  }
}
