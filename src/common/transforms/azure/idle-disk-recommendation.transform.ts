import moment from 'moment'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationPriority } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationType } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { AzureRecommendationInterface } from '../../interfaces/azure/azure-recommendation.interface'
import { RecommendationInterface } from '../../interfaces/recommendation.interface'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'

export default function AzureIdleDiskRecommendationTransform(
  recommendation: AzureRecommendationInterface,
): RecommendationInterface {
  const {
    id,
    shortDescription,
    // extendedProperties,
    impact,
    cloudState,
    lastUpdated,
  } = recommendation
  // const { savingsAmount, savingsCurrency, recommendationMessage } =
  //   extendedProperties
  const now = moment()
  const duration = moment.duration(now.diff(lastUpdated))
  const durationInSecond = Math.floor(duration.asSeconds())
  return {
    description: shortDescription.problem,
    recommendationCloudId: id,
    currencyUnit: null,
    location: null,
    regionId: null,
    potentialSaving: null,
    variant: recommendation,
    provider: CloudProvider.AZURE,
    priority: RecommendationPriority[impact.toUpperCase()],
    state:
      cloudState === CloudRecommendationState.DISMISSED
        ? RecommendationState.DISMISSED
        : RecommendationState.ACTIVE,
    cloudState,
    action: '',
    category: RecommendationCategoryEnum.COST,
    durationInSecond,
    type: RecommendationType.ASSET,
  }
}
