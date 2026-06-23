import { Field } from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'
import { IntFilter } from '../prisma/int-filter.input'
import { StringFilter } from '../prisma/string-filter.input'
import { StringNullableFilter } from '../prisma/string-nullable-filter.input'
import { JobInfoRelationFilter } from '../job-info/job-info-relation-filter.input'
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input'
import { BoolFilter } from '../prisma/bool-filter.input'
import { EnumResourceDataStateFilter } from '../prisma/enum-resource-data-state-filter.input'
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input'
import { RegionMappingRelationFilter } from '../region-mapping/region-mapping-relation-filter.input'
import { IntNullableFilter } from '../prisma/int-nullable-filter.input'
import { DateTimeFilter } from '../prisma/date-time-filter.input'
import { TagMappingListRelationFilter } from '../tag-mapping/tag-mapping-list-relation-filter.input'
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input'
import { ProductMappingListRelationFilter } from '../product-mapping/product-mapping-list-relation-filter.input'
import { RecommendationListRelationFilter } from '../recommendation/recommendation-list-relation-filter.input'
import { RecommenderInsightListRelationFilter } from '../recommender-insight/recommender-insight-list-relation-filter.input'

@InputType()
export class ResourceDataWhereInput {
  @Field(() => [ResourceDataWhereInput], { nullable: true })
  AND?: Array<ResourceDataWhereInput>

  @Field(() => [ResourceDataWhereInput], { nullable: true })
  OR?: Array<ResourceDataWhereInput>

  @Field(() => [ResourceDataWhereInput], { nullable: true })
  NOT?: Array<ResourceDataWhereInput>

  @Field(() => IntFilter, { nullable: true })
  id?: IntFilter

  @Field(() => StringFilter, { nullable: true })
  cloudId?: StringFilter

  @Field(() => StringNullableFilter, { nullable: true })
  name?: StringNullableFilter

  @Field(() => IntFilter, { nullable: true })
  jobInfoId?: IntFilter

  @Field(() => JobInfoRelationFilter, { nullable: true })
  jobInfo?: JobInfoRelationFilter

  @Field(() => JsonNullableFilter, { nullable: true })
  variant?: JsonNullableFilter

  @Field(() => BoolFilter, { nullable: true })
  isDeleted?: BoolFilter

  @Field(() => EnumResourceDataStateFilter, { nullable: true })
  resourceState?: EnumResourceDataStateFilter

  @Field(() => DateTimeNullableFilter, { nullable: true })
  resourceCreatedTime?: DateTimeNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  regionId?: StringNullableFilter

  @Field(() => RegionMappingRelationFilter, { nullable: true })
  region?: RegionMappingRelationFilter

  @Field(() => StringNullableFilter, { nullable: true })
  zoneId?: StringNullableFilter

  @Field(() => IntNullableFilter, { nullable: true })
  createdBy?: IntNullableFilter

  @Field(() => IntNullableFilter, { nullable: true })
  updatedBy?: IntNullableFilter

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter

  @Field(() => TagMappingListRelationFilter, { nullable: true })
  tagMapping?: TagMappingListRelationFilter

  @Field(() => FloatNullableFilter, { nullable: true })
  accruedCost?: FloatNullableFilter

  @Field(() => ProductMappingListRelationFilter, { nullable: true })
  productMapping?: ProductMappingListRelationFilter

  @Field(() => RecommendationListRelationFilter, { nullable: true })
  recommendation?: RecommendationListRelationFilter

  @Field(() => RecommenderInsightListRelationFilter, { nullable: true })
  recommenderInsight?: RecommenderInsightListRelationFilter
}
