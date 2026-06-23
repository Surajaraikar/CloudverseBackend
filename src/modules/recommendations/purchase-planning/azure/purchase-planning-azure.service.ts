import { Injectable } from '@nestjs/common'
import {
  AzureRecommendationCategory,
  AzureRecommendationTypeGuid,
} from '../../../../common/constants/recommenders.constant'
import { PrismaService } from '../../../prisma/prisma.service'
import { SecurityService } from '../../../security/security.service'
import { AzureAdvisorBase } from '../../base/azure-advisor.base'

@Injectable()
export class AzurePurchasePlanningVmRecommendationService extends AzureAdvisorBase {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      prisma,
      securityService,
      AzureRecommendationCategory.COST,
      AzureRecommendationTypeGuid.PURCHASE_PLANNING,
    )
  }
}
