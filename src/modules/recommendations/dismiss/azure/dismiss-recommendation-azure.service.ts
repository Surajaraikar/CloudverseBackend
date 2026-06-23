import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../../prisma/prisma.service'
import { SecurityService } from '../../../security/security.service'
import { AzureAdvisorBase } from '../../base/azure-advisor.base'

@Injectable()
export class AzureDismissRecommendationService extends AzureAdvisorBase {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(prisma, securityService)
  }
}
