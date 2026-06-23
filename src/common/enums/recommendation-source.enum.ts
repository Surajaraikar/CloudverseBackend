import { registerEnumType } from '@nestjs/graphql'

export enum RecommendationSource {
  CUSTOM_ML = 'CUSTOM_ML',
  CUSTOM_RULE = 'CUSTOM_RULE',
  PROVIDER = 'PROVIDER',
}

registerEnumType(RecommendationSource, {
  name: 'RecommendationSource',
  description: 'Recommendation source classification',
})
