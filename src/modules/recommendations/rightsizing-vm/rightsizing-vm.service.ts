import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import GcpRightSizingRecommendationTransform from '../../../common/transforms/gcp/right-sizing-recommendation.transform'
import { GcpRightSizingVmRecommendationService } from './gcp/rightsizing-vm-gcp.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AwsRightsizingVmRecommendationService } from './aws/rightsizing-vm-aws.service'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { PrismaService } from '../../prisma/prisma.service'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'

@Injectable()
export class RightSizingVmService implements RecommenderInterface {
  private readonly logger = new Logger(RightSizingVmService.name)

  constructor(
    private readonly gcpRightSizingRecommendationService: GcpRightSizingVmRecommendationService,
    private readonly awsRightsizingVmService: AwsRightsizingVmRecommendationService,
    private readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.gcpRightSizingRecommendationService.fetchAll(
          integration,
        )
        const recIdResourceIdMap =
          await this.gcpRightSizingRecommendationService.getRecommendationIdResourceDataMap(
            integration,
            data,
            ResourceTypeEnum.CE_INSTANCE,
          )

        return data
          .map((r) => ({
            ...GcpRightSizingRecommendationTransform(r),
            resourceDataId:
              recIdResourceIdMap[
                GcpRightSizingVmRecommendationService._extractRecommendationId(
                  r,
                )
              ],
            jobInfoId,
          }))
          .filter((r) => r.resourceDataId)
      }
      case CloudProvider.AWS: {
        const rightsizingRecommendations =
          await this.awsRightsizingVmService.fetchAll(integration)

        // TODO: map
        const recommendations: RecommendationCreateInterface[] = []
        for (const recommendation of rightsizingRecommendations) {
          const {
            CurrentInstance,
            RightsizingType,
            ModifyRecommendationDetail,
          } = recommendation
          switch (RightsizingType) {
            case 'Modify': {
              // TODO: convert to CONS
              const firstPriority =
                ModifyRecommendationDetail.TargetInstances[0]
              const potentialSaving = +firstPriority.EstimatedMonthlySavings
              const title = `${RightsizingType} instance ${CurrentInstance.ResourceId}`
              const description = `We recommend that you modify your underutilized ${
                CurrentInstance.ResourceDetails?.EC2ResourceDetails
                  ?.InstanceType
              } instance to a ${
                firstPriority.ResourceDetails?.EC2ResourceDetails?.InstanceType
              } instance to save an estimated ${Number(
                potentialSaving.toFixed(2),
              )} per month.`
              const durationInSecond = 172800 //  TODO: current 2 Days
              const resourceData = await this.prisma.resourceData.findFirst({
                where: {
                  cloudId: CurrentInstance.ResourceId,
                  jobInfo: {
                    integration: {
                      id: integration.id,
                      isDeleted: false,
                    },
                    isDeleted: false,
                  },
                  isDeleted: false,
                },
              })
              if (!resourceData) {
                throw new BadRequestException(
                  `Resource data not found for ${CurrentInstance.ResourceId}`,
                )
              }

              // EXAMPLE Region: "Asia Pacific (Singapore)" => Result: "Singapore"
              const regExp = /\(([^)]{1,100}?)\)$/
              const matches = regExp.exec(
                CurrentInstance.ResourceDetails?.EC2ResourceDetails?.Region,
              )
              //matches[1] contains the value between the parentheses
              const cityName = matches[1]
              const region = await this.prisma.regionMapping.findFirst({
                where: {
                  city: cityName,
                  provider: CloudProvider.AWS,
                  isDeleted: false,
                },
              })
              const recommendationCloudId = `${CurrentInstance.ResourceId}-${RightsizingType}-${firstPriority.ResourceDetails?.EC2ResourceDetails?.InstanceType}`

              recommendations.push({
                title,
                description,
                provider: CloudProvider.AWS,
                recommendationCloudId,
                priority: RecommendationPriority.LOW, // TODO:
                potentialSaving,
                currencyUnit: firstPriority.CurrencyCode || CurrencyUnit.USD,
                state: RecommendationState.ACTIVE,
                cloudState: CloudRecommendationState.ACTIVE,
                location: cityName,
                regionId: region?.regionId,
                action: RightsizingType,
                category: RecommendationCategoryEnum.COST,
                durationInSecond,
                variant: recommendation,
                jobInfoId,
                resourceDataId: resourceData.id,
                type: RecommendationType.ASSET,
              })
              break
            }
            case 'Terminate': // TODO: convert to CONS
              break
          }
        }
        return recommendations
      }
      default: {
        this.logger.warn(
          `RightSizing VM Recommendation not supported for provider ${provider}, integrationId: ${integration.id}, jobInfoId: ${jobInfoId}`,
        )
        return []
      }
    }
  }
}
