import { Field, InputType } from '@nestjs/graphql'
import { EnumResourceDataStateFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/enum-resource-data-state-filter.input'
import { DateTimeNullableFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/date-time-nullable-filter.input'
import { StringNullableFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/string-nullable-filter.input'
import { RegionMappingRelationFilter } from '../../../../@generated/prisma-nestjs-graphql/region-mapping/region-mapping-relation-filter.input'
import { DateTimeFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/date-time-filter.input'
import { TagMappingListRelationFilter } from '../../../../@generated/prisma-nestjs-graphql/tag-mapping/tag-mapping-list-relation-filter.input'
import { EnumCloudProviderFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/enum-cloud-provider-filter.input'
import { IntNullableFilter } from '../../../../@generated/prisma-nestjs-graphql/prisma/int-nullable-filter.input'

@InputType()
export class FindManyCostMonthlyByResourceWhereInput {
  @Field(() => EnumResourceDataStateFilter, { nullable: true })
  resourceState?: EnumResourceDataStateFilter

  @Field(() => DateTimeNullableFilter, { nullable: true })
  resourceCreatedTime?: DateTimeNullableFilter

  @Field(() => IntNullableFilter, { nullable: true })
  integrationId?: IntNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  department?: StringNullableFilter

  @Field(() => StringNullableFilter, { nullable: true })
  regionId?: StringNullableFilter

  @Field(() => RegionMappingRelationFilter, { nullable: true })
  region?: RegionMappingRelationFilter

  @Field(() => StringNullableFilter, { nullable: true })
  zoneId?: StringNullableFilter

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter

  @Field(() => TagMappingListRelationFilter, { nullable: true })
  tagMapping?: TagMappingListRelationFilter

  @Field(() => EnumCloudProviderFilter, { nullable: true })
  provider?: EnumCloudProviderFilter
}
