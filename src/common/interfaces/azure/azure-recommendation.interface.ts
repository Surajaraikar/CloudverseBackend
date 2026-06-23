import { ResourceRecommendationBase } from '@azure/arm-advisor'
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'

export interface AzureRecommendationInterface
  extends ResourceRecommendationBase {
  cloudState: CloudRecommendationState
}
