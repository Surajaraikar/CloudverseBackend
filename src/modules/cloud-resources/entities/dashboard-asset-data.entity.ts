import { Field, Int, ObjectType } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'
import { DashboardAssetResourceCategory } from '@common/types/dashboard-asset-resource-type'
import { DashboardAssetSummaryType } from '@common/types/dashboard-asset-summary'

@ObjectType()
export class DashboardAssetData {
  @Field(() => GraphQLJSON, { nullable: false })
  resourceCategory: DashboardAssetResourceCategory

  @Field(() => [GraphQLJSON], { nullable: false })
  summary: DashboardAssetSummaryType[]

  @Field(() => Int, { nullable: false })
  total: number
}
