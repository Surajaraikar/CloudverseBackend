import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { DismissRecommendationInterface } from '../../../common/interfaces/dismiss-recommendation.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { AzureDismissRecommendationService } from './azure/dismiss-recommendation-azure.service'
import { GcpDismissRecommendationService } from './gcp/dismiss-recommendation-gcp.service'
import IntegrationUtils from '@utils/integration.utils'

@Injectable()
export class DismissRecommendationService
  implements DismissRecommendationInterface
{
  protected logger = new Logger(this.constructor.name)
  constructor(
    private readonly azureDismissRecommendationService: AzureDismissRecommendationService,
    private readonly gcpDismissRecommendationService: GcpDismissRecommendationService,
    private readonly prisma: PrismaService,
  ) {}

  async restore(orgId: number, recommendationId: number): Promise<void> {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        id: recommendationId,
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
      },
    })

    if (!recommendation) {
      throw new BadRequestException('Recommendation not found')
    }

    if (recommendation.state !== RecommendationState.DISMISSED) {
      this.logger.error(
        `Cannot restore recommendation with id ${recommendationId} because it state is ${recommendation.state}`,
      )

      throw new BadRequestException('Recommendation is not dismissed')
    }

    if (!recommendation.isCustom) {
      this.logger.error(
        `Cannot restore recommendation with id ${recommendationId} because it is not a custom recommendation`,
      )

      throw new BadRequestException('Cannot restore non-custom recommendations')
    }

    await this.prisma.recommendation
      .update({
        where: { id: recommendationId },
        data: { state: RecommendationState.ACTIVE },
      })
      .catch(async (error) => {
        this.logger.error(
          `Failed to restore recommendation with id ${recommendationId}: ${error.message}`,
        )

        await this.prisma.recommendation.update({
          where: { id: recommendationId },
          data: { state: RecommendationState.ERROR_PRONE },
        })
      })
  }

  async dismiss(
    reason: string,
    orgId: number,
    recommendationId: number,
  ): Promise<any> {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        id: recommendationId,
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
        state: {
          not: RecommendationState.DISMISSED,
        },
      },
      include: {
        jobInfo: true,
      },
    })
    if (!recommendation) {
      throw new BadRequestException('Recommendation not found')
    }
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: recommendation.jobInfo.integrationId,
        isDeleted: false,
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
      },
    })
    if (!integration) {
      throw new BadRequestException('Integration not found')
    }

    if (!recommendation.isCustom) {
      const { provider } = integration
      try {
        switch (provider) {
          case CloudProvider.AZURE: {
            await this.azureDismissRecommendationService.dismissRecommendation(
              integration,
              recommendation,
            )
            break
          }
          case CloudProvider.GCP: {
            await this.gcpDismissRecommendationService.dismissRecommendation(
              integration,
              recommendation,
            )
            break
          }
          case CloudProvider.AWS: {
            this.logger.warn(
              'AWS Recommendation dismiss is only executed locally.',
            )
            break
          }
          default:
            this.logger.warn(
              `${provider} Recommendation dismiss is only executed locally.`,
            )
            break
        }
      } catch (e) {
        this.logger.warn(JSON.stringify(e))
      }
    }

    // Update recommendation state
    await this.prisma.recommendation
      .update({
        where: {
          id: recommendationId,
        },
        data: {
          reason,
          state: RecommendationState.DISMISSED,
          cloudState: RecommendationState.DISMISSED,
        },
      })
      .catch(async (error: Error) => {
        this.logger.error(
          `Failed to dismiss recommendation with id ${recommendationId}: ${error.message}`,
        )

        await this.prisma.recommendation.update({
          where: {
            id: recommendationId,
          },
          data: {
            reason,
            state: RecommendationState.ERROR_PRONE,
            errorState: RecommendationState.DISMISSED,
          },
        })
      })
  }
}
