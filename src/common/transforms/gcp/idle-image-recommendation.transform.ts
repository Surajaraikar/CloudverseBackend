import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationInterface } from '../../interfaces/recommendation.interface'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import GcpUtils from '../../../utils/gcp.utils'
import { RecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { Schema$GoogleCloudRecommenderV1Recommendation } from '../../interfaces/gcp/googleapis/recommendations.interface'
import { Time } from '../../../utils'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationType } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'

export default function GcpIdleImageRecommendationTransform(
  recommendation: Schema$GoogleCloudRecommenderV1Recommendation,
): RecommendationInterface {
  const {
    primaryImpact: {
      costProjection: { cost: costProjectionInfo },
    },
    stateInfo: { state },
    content: {
      overview: { resourceName, location, resource },
    },
  } = recommendation

  const zone =
    recommendation.name
      .match('locations/(.*?)/recommenders')?.[1]
      ?.split('-')
      .slice(0, -1)
      .join('-') || ''
  const projectId = resource.match(`projects/(.*?)/${location}`)?.[1]

  // https://console.cloud.google.com/compute/imagesDetail/projects/ts-engineering-337304/global/images/test-mcp?project=ts-engineering-337304
  const resourceConsoleUrl = `https://console.cloud.google.com/compute/imagesDetail/projects/${projectId}/${location}/images/${resourceName}?project=${projectId}`
  const displayResourceConsoleUrl = 'View image'

  return {
    title: recommendation.description,
    description: recommendation.description,
    // Extracting recommendation ID in GCP from path
    recommendationCloudId:
      recommendation.name.match('recommendations/(.*?)$')?.[1] || '',
    currencyUnit: costProjectionInfo.currencyCode || CurrencyUnit.USD,
    // Extracting region from zone from name path
    location: location,
    regionId: zone || location,
    // Build cost with the cost projection payloads, including nanos, units, currency
    potentialSaving: GcpUtils.buildProjectionCost(
      costProjectionInfo.units?.toString(),
      costProjectionInfo.nanos,
      costProjectionInfo.currencyCode,
    ),
    variant: recommendation,
    provider: CloudProvider.GCP,
    priority: GcpUtils.getRecommendationPriority(recommendation.priority),
    state:
      state === CloudRecommendationState.DISMISSED ||
      state === CloudRecommendationState.CLAIMED
        ? RecommendationState.DISMISSED
        : RecommendationState.ACTIVE,
    cloudState:
      (state && CloudRecommendationState[state]) ||
      CloudRecommendationState.UNKNOWN,
    action: recommendation.content.overview?.recommendedAction || '',
    category: RecommendationCategoryEnum.COST,
    durationInSecond: Time.transformStringSecondToNumberSecond(
      recommendation.primaryImpact?.costProjection?.duration,
    ),
    type: RecommendationType.ASSET,
    lastRefreshTime: recommendation.lastRefreshTime,
    resourceConsoleUrl,
    displayResourceConsoleUrl,
  }
}
