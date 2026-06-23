import { registerEnumType } from '@nestjs/graphql'

export enum ResourceCategoryType {
  CLOUD_RESOURCE = 'CLOUD_RESOURCE',
  CLOUD_COST = 'CLOUD_COST',
  SYSTEM = 'SYSTEM',
  RECOMMENDATION = 'RECOMMENDATION',
  RECOMMENDER_INSIGHT = 'RECOMMENDER_INSIGHT',
  METRICS = 'METRICS',
}

registerEnumType(ResourceCategoryType, {
  name: 'ResourceCategoryType',
  description: undefined,
})
