import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationInterface } from '../../interfaces/recommendation.interface'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import GcpUtils from '../../../utils/gcp.utils'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { Schema$GoogleCloudRecommenderV1Recommendation } from '../../interfaces/gcp/googleapis/recommendations.interface'
import { Time } from '../../../utils'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationType } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'

export default function GcpRightSizingRecommendationTransform(
  recommendation: Schema$GoogleCloudRecommenderV1Recommendation,
): RecommendationInterface {
  const {
    stateInfo: { state },
  } = recommendation
  return {
    title: recommendation.description,
    description: recommendation.description,
    recommendationCloudId:
      recommendation.name.match('recommendations/(.*?)$')?.[1] || '',
    currencyUnit:
      recommendation.additionalImpact[0].costProjection.cost.currencyCode ||
      CurrencyUnit.USD,
    regionId:
      recommendation.name
        .match('locations/(.*?)/recommenders')?.[1]
        ?.split('-')
        .slice(0, -1)
        .join('-') || '',

    location: recommendation.name.match('locations/(.*?)/recommenders')?.[1],
    potentialSaving: GcpUtils.buildProjectionCost(
      recommendation.additionalImpact[0].costProjection.cost.units?.toString(),
      recommendation.additionalImpact[0].costProjection.cost.nanos,
    ),
    variant: recommendation,
    provider: CloudProvider.GCP,
    priority: GcpUtils.getRecommendationPriority(recommendation.priority),
    type: RecommendationType.ASSET,
    state:
      state === CloudRecommendationState.DISMISSED ||
      state === CloudRecommendationState.CLAIMED
        ? RecommendationState.DISMISSED
        : RecommendationState.ACTIVE,
    cloudState:
      (state && CloudRecommendationState[state]) ||
      CloudRecommendationState.UNKNOWN,
    action: recommendation.content.overview?.recommendedAction || '',
    category: recommendation.primaryImpact.category || 'UNKNOWN',
    durationInSecond: Time.transformStringSecondToNumberSecond(
      recommendation.primaryImpact?.costProjection?.duration,
    ),
  }
}
