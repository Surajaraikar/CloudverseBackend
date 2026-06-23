import { Field, Float, ObjectType } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import GraphQLJSON from 'graphql-type-json'
import { DashboardAssetResourceCategory } from '@common/types/dashboard-asset-resource-type'

@ObjectType()
class DashboardTopSpendAssetData {
  @Field(() => GraphQLJSON, { nullable: false })
  resourceCategory: DashboardAssetResourceCategory

  @Field(() => Float, { nullable: false })
  total: number
}

@ObjectType()
export class DashboardTopSpendAsset {
  @Field(() => CustomCloudProvider, { nullable: false })
  provider: CustomCloudProvider

  @Field(() => [DashboardTopSpendAssetData], { nullable: false })
  assets: DashboardTopSpendAssetData[]
}
