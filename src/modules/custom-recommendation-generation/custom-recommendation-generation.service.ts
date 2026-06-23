import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { JobOutput } from '@common/dtos/job.ouput'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { PrismaService } from '../prisma/prisma.service'
import { JobInfoService } from '../job-info/job-info.service'
import { JobSyncBase } from '../base/job-sync.base'
import { CustomRecommendationGenerationFactory } from './factories/custom-recommendation-generation.factory'
import { Integration } from '@prisma/client'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'

@Injectable()
export class CustomRecommendationGenerationService extends JobSyncBase {
  protected logger = new Logger(this.constructor.name)

  constructor(
    protected readonly jobInfoService: JobInfoService,
    protected readonly prisma: PrismaService,
    protected readonly generationFactory: CustomRecommendationGenerationFactory,
  ) {
    super(prisma, jobInfoService, generationFactory, 
      [
        ResourceCategoryEnum.CUSTOM_RECOMMENDATION_GENERATION,
      ]
    )
  }

  async syncByIntegrationId(
    orgId: number,
    integrationId: number,
  ): Promise<JobOutput> {
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: integrationId,
        orgId,
        isDeleted: false,
      },
    })
    if (!integration)
      throw new BadRequestException(
        `Custom Recommendation Generation Sync By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )

    this.syncAll(integration).catch((err) => {
      this.logger.error(err)
    })

    return {
      message: 'Job submitted',
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    recommendations: RecommendationCreateInterface[],
    resourceTypeName: string,
  ): Promise<any> {
    
    const uniqueRecommendations = [
     ...new Map(
       recommendations.map(item => [item.recommendationCloudId, item])
      ).values()
    ]

    if (!uniqueRecommendations?.length) {
      return {
        created: 0,
        updated: 0,
        deleted: 0,
        skipped: true,
        reason: 'Empty recommendations array - service uses direct save pattern',
      }
    }

    const existingRecommendations = await this.prisma.recommendation.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
        jobInfo: { integration: { orgId } },
      },
    })

    const existingMap = new Map(
      existingRecommendations.map((r) => [r.recommendationCloudId, r]),
    )

    const newMap = new Map(
      uniqueRecommendations.map((r) => [r.recommendationCloudId, r]),
    )

    const recommendationsToDelete = existingRecommendations.filter(
      (r) => !newMap.has(r.recommendationCloudId),
    )

    const recommendationsToCreate = uniqueRecommendations.filter(
      (r) => !existingMap.has(r.recommendationCloudId),
    )

    const recommendationsToUpdate = uniqueRecommendations
      .filter((r) => existingMap.has(r.recommendationCloudId))
      .map((r) => ({ ...r, id: existingMap.get(r.recommendationCloudId)?.id }))

    const [deleteResult, updateResults, createResult] = await this.prisma.$transaction(
      async (tx) => {
        return await Promise.all([
          recommendationsToDelete.length
            ? tx.recommendation.updateMany({
                where: {
                  id: {
                    in: recommendationsToDelete.map((r) => r.id),
                  },
                },
                data: { isDeleted: true },
              })
            : Promise.resolve({ count: 0 }),

          Promise.all(
            recommendationsToUpdate.map((rec) =>
              tx.recommendation.update({
                where: { id: rec.id },
                data: {
                  resourceDataId: rec.resourceDataId,
                  description: rec.description,
                  potentialSaving: rec.potentialSaving,
                  location: rec.location || null,
                  cloudState: rec.cloudState,
                  currencyUnit: rec.currencyUnit,
                  regionId: rec.regionId,
                  durationInSecond: rec.durationInSecond || null,
                  lastRefreshTime: rec.lastRefreshTime || null,
                  resourceConsoleUrl: rec.resourceConsoleUrl || null,
                  displayResourceConsoleUrl: rec.displayResourceConsoleUrl || null,
                },
              }).catch((error) => {
                this.logger.warn(`Update failed for recommendation ${rec.id}: ${error.message}`)
                throw error // Re-throw to trigger transaction rollback
              })
            ),
          ),

          recommendationsToCreate.length
            ? tx.recommendation.createMany({
                data: recommendationsToCreate,
              })
            : Promise.resolve({ count: 0 }),
        ])
      },
      {
        timeout: 60000, // 60 second timeout for large batches
        maxWait: 10000, // Max wait time to acquire transaction
      }
    )

    return {
      created: createResult.count,
      updated: updateResults.filter(Boolean).length,
      deleted: deleteResult.count,
    }
  }
}