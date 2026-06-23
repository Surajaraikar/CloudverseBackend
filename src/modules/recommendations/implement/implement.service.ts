import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { RecommendationState } from '@prisma/client'
import IntegrationUtils from '@utils/integration.utils'

@Injectable()
export class ImplementRecommendService {
  protected logger = new Logger(this.constructor.name)

  constructor(private readonly prisma: PrismaService) {}

  async implement(id: number, orgId: number) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        id,
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
        state: {
          in: [RecommendationState.ACTIVE, RecommendationState.ERROR_PRONE],
        },
      },
    })

    if (!recommendation) {
      throw new Error(
        `Recommendation not found or state is not ${RecommendationState.ACTIVE}`,
      )
    }

    await this.prisma.recommendation
      .update({
        where: {
          id,
        },
        data: {
          state: RecommendationState.IMPLEMENTED,
        },
      })
      .catch(async (err: Error) => {
        this.logger.error(
          `Cannot implement recommendation ${id}: ${err.message}`,
        )

        await this.prisma.recommendation.update({
          where: {
            id,
          },
          data: {
            state: RecommendationState.ERROR_PRONE,
            errorState: RecommendationState.IMPLEMENTED,
          },
        })
      })
  }
}
