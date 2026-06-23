import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationPriority } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { AzureRecommendationInterface } from '../../interfaces/azure/azure-recommendation.interface'
import { RecommendationInterface } from '../../interfaces/recommendation.interface'
import moment from 'moment'
import { RecommendationType } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'

export default function AzurePurchasePlanningRecommendationTransform(
  recommendation: AzureRecommendationInterface,
): RecommendationInterface {
  const {
    id,
    shortDescription,
    extendedProperties,
    category,
    impact,
    cloudState,
    lastUpdated,
  } = recommendation

  const now = moment()
  const duration = moment.duration(now.diff(lastUpdated))
  const durationInSecond = Math.floor(duration.asSeconds())

  return {
    description: shortDescription.problem,
    recommendationCloudId: id,
    currencyUnit: extendedProperties.savingsCurrency,
    location: null,
    regionId: null,
    potentialSaving: parseFloat(extendedProperties.savingsAmount || '0'),
    variant: recommendation,
    provider: CloudProvider.AZURE,
    priority: RecommendationPriority[impact.toUpperCase()],
    state:
      cloudState === CloudRecommendationState.DISMISSED
        ? RecommendationState.DISMISSED
        : RecommendationState.ACTIVE,
    cloudState,
    action: buildAction(extendedProperties),
    category: category.toUpperCase(),
    durationInSecond,
    type: RecommendationType.ACCOUNT,
  }
}

function buildAction(extendedProperties: any): string {
  const { commitment, savingsCurrency } = extendedProperties
  if (commitment && savingsCurrency) {
    return `Consider adding a savings plan for compute for an hourly commitment of ${commitment} ${savingsCurrency}`
  }
  return null
}
