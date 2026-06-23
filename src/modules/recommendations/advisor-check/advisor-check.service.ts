import { Injectable } from '@nestjs/common'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { CloudProvider } from '@prisma/client'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import AwsTrustedAdvisorService from '@modules/recommendations/advisor-check/aws/aws-trusted-advisor.service'

@Injectable()
export class AdvisorCheckService implements RecommenderInterface {
  constructor(
    private readonly awsTrustedAdvisorService: AwsTrustedAdvisorService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        return await this.awsTrustedAdvisorService.fetchAll(
          jobInfoId,
          integration,
        )
      }
    }
  }
}
