import { Field } from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'
import { IntFilter } from '../prisma/int-filter.input'
import { StringNullableFilter } from '../prisma/string-nullable-filter.input'
import { EnumCloudProviderFilter } from '../prisma/enum-cloud-provider-filter.input'
import { IntNullableFilter } from '../prisma/int-nullable-filter.input'
import { ResourceDataRelationFilter } from '../resource-data/resource-data-relation-filter.input'
import { RegionMappingRelationFilter } from '../region-mapping/region-mapping-relation-filter.input'
import { StringFilter } from '../prisma/string-filter.input'
import { EnumRecommendationPriorityNullableFilter } from '../prisma/enum-recommendation-priority-nullable-filter.input'
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input'
import { EnumCurrencyUnitNullableFilter } from '../prisma/enum-currency-unit-nullable-filter.input'
import { EnumCloudRecommendationStateFilter } from '../prisma/enum-cloud-recommendation-state-filter.input'
import { EnumRecommendationStateFilter } from '../prisma/enum-recommendation-state-filter.input'
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input'
import { EnumRecommendationTypeFilter } from '../prisma/enum-recommendation-type-filter.input'
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input'
import { BoolFilter } from '../prisma/bool-filter.input'
import { DateTimeFilter } from '../prisma/date-time-filter.input'
import { JobInfoRelationFilter } from '../job-info/job-info-relation-filter.input'
import { RecommenderInsightListRelationFilter } from '../recommender-insight/recommender-insight-list-relation-filter.input'

@InputType()
export class RecommendationWhereInput {
  @Field(() => [RecommendationWhereInput], { nullable: true })
  AND?: Array<RecommendationWhereInput>

  @Field(() => [RecommendationWhereInput], { nullable: true })
  OR?: Array<RecommendationWhereInput>

  @Field(() => [RecommendationWhereInput], { nullable: true })
  NOT?: Array<RecommendationWhereInput>

  @Field(() => IntFilter, { nullable: true })
  id?: IntFilter

  @Field(() => StringNullableFilter, { nullable: true })
  title?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  description?: StringNullableFilter

  @Field(() => EnumCloudProviderFilter, { nullable: true })
  provider?: EnumCloudProviderFilter

  @Field(() => IntNullableFilter, { nullable: true })
  resourceDataId?: IntNullableFilter

  @Field(() => ResourceDataRelationFilter, { nullable: true })
  resourceData?: ResourceDataRelationFilter

  @Field(() => StringNullableFilter, { nullable: true })
  regionId?: StringNullableFilter

  @Field(() => RegionMappingRelationFilter, { nullable: true })
  region?: RegionMappingRelationFilter

  @Field(() => StringFilter, { nullable: true })
  recommendationCloudId?: StringFilter

  @Field(() => EnumRecommendationPriorityNullableFilter, { nullable: true })
  priority?: EnumRecommendationPriorityNullableFilter

  @Field(() => FloatNullableFilter, { nullable: true })
  potentialSaving?: FloatNullableFilter

  @Field(() => EnumCurrencyUnitNullableFilter, { nullable: true })
  currencyUnit?: EnumCurrencyUnitNullableFilter

  @Field(() => EnumCloudRecommendationStateFilter, { nullable: true })
  cloudState?: EnumCloudRecommendationStateFilter

  @Field(() => EnumRecommendationStateFilter, { nullable: true })
  state?: EnumRecommendationStateFilter

  @Field(() => StringNullableFilter, { nullable: true })
  location?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  action?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  category?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  reason?: StringNullableFilter

  @Field(() => IntNullableFilter, { nullable: true })
  durationInSecond?: IntNullableFilter

  @Field(() => DateTimeNullableFilter, { nullable: true })
  lastRefreshTime?: DateTimeNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  displayResourceConsoleUrl?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  resourceConsoleUrl?: StringNullableFilter

  @Field(() => EnumRecommendationTypeFilter, { nullable: true })
  type?: EnumRecommendationTypeFilter

  @Field(() => JsonNullableFilter, { nullable: true })
  variant?: JsonNullableFilter

  @Field(() => BoolFilter, { nullable: true })
  isDeleted?: BoolFilter

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter

  @Field(() => IntFilter, { nullable: true })
  jobInfoId?: IntFilter

  @Field(() => JobInfoRelationFilter, { nullable: true })
  jobInfo?: JobInfoRelationFilter

  @Field(() => RecommenderInsightListRelationFilter, { nullable: true })
  recommenderInsight?: RecommenderInsightListRelationFilter

  @Field(() => [StringNullableFilter], { nullable: true })
  subType?: StringNullableFilter
}
