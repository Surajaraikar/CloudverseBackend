import { registerEnumType } from '@nestjs/graphql'

export enum SkuRecommendationType {
  REGION_CHANGE = 'region-change',
  PROVIDER_CHANGE = 'provider-change',
  PLATFORM_CHANGE = 'platform-change',
}

registerEnumType(SkuRecommendationType, {
  name: 'SkuRecommendationType',
  description: 'Type of SKU recommendation',
})
