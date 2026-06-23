import { registerEnumType } from '@nestjs/graphql'

export enum RecommendationSortOrder {
  HIGHEST_POTENTIAL_SAVINGS = 'HIGHEST_POTENTIAL_SAVINGS',
  LOWEST_POTENTIAL_SAVINGS = 'LOWEST_POTENTIAL_SAVINGS',
}

registerEnumType(RecommendationSortOrder, {
  name: 'RecommendationSortOrder',
  description: 'Recommendation sort order',
})
