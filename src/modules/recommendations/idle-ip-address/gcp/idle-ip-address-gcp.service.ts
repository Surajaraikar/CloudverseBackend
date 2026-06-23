import { Injectable } from '@nestjs/common'
import { ZonesService } from '../../../cloud-resources/ce/zones/zones.service'
import { GcpRecommenderIds } from '../../../../common/constants/recommenders.constant'
import { GcpRecommenderBase } from '../../base/gcp-recommender.base'
import { PrismaService } from '../../../prisma/prisma.service'
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class GcpIdleIpAddressRecommendationService extends GcpRecommenderBase {
  constructor(
    zone: ZonesService,
    prisma: PrismaService,
    securityService: SecurityService,
  ) {
    super(prisma, securityService, zone, GcpRecommenderIds.IDLE_IP_ADDRESS)
  }
}
