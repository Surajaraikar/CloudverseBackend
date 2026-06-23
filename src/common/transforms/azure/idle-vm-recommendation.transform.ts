import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationPriority } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { AzureRecommendationInterface } from '../../interfaces/azure/azure-recommendation.interface'
import { RecommendationInterface } from '../../interfaces/recommendation.interface'
import moment from 'moment'
import { RecommendationType } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'
import { Logger } from '@nestjs/common'

export default function AzureIdleVmRecommendationTransform(
  recommendation: AzureRecommendationInterface,
): RecommendationInterface {
  const {
    id,
    shortDescription,
    extendedProperties,
    impact,
    cloudState,
    lastUpdated,
    resourceMetadata,
  } = recommendation
  const { savingsAmount, savingsCurrency, recommendationMessage } =
    extendedProperties
  Logger.log({
    describe: '_AzureIdleVmRecommendationTransform',
    recommendation,
    extendedProperties,
    potentialsaving: parseFloat(savingsAmount || '0'),
  })

  const now = moment()
  const duration = moment.duration(now.diff(lastUpdated))
  const durationInSecond = Math.floor(duration.asSeconds())
  const resourceId = resourceMetadata?.resourceId
  const resourceConsoleUrl = `https://portal.azure.com/#@/resource${resourceId}/overview`
  const displayResourceConsoleUrl = 'View instance'
  return {
    description: shortDescription.problem,
    recommendationCloudId: id,
    currencyUnit: savingsCurrency,
    location: null,
    regionId: null,
    potentialSaving: parseFloat(savingsAmount || '0'),
    variant: recommendation,
    provider: CloudProvider.AZURE,
    priority: RecommendationPriority[impact.toUpperCase()],
    state:
      cloudState === CloudRecommendationState.DISMISSED
        ? RecommendationState.DISMISSED
        : RecommendationState.ACTIVE,
    cloudState,
    action: recommendationMessage,
    category: RecommendationCategoryEnum.COST,
    durationInSecond,
    type: RecommendationType.ASSET,
    lastRefreshTime: recommendation.lastUpdated,
    resourceConsoleUrl,
    displayResourceConsoleUrl,
  }
}
