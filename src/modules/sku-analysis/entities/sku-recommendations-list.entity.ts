import { Field, ObjectType } from '@nestjs/graphql'
import { PaginatedSkuRegionRecommendation } from './sku-region-recommendation.entity'
import { PaginatedSkuProviderRecommendation } from './sku-provider-recommendation.entity'
import { PaginatedSkuPlatformRecommendation } from './sku-platform-recommendation.entity'

@ObjectType()
export class SkuRecommendationsListResponse {
  @Field(() => PaginatedSkuRegionRecommendation, { nullable: true })
  regionRecommendations?: PaginatedSkuRegionRecommendation

  @Field(() => PaginatedSkuProviderRecommendation, { nullable: true })
  providerRecommendations?: PaginatedSkuProviderRecommendation

  @Field(() => PaginatedSkuPlatformRecommendation, { nullable: true })
  platformRecommendations?: PaginatedSkuPlatformRecommendation
}
