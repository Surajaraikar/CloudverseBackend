import { Field, ObjectType, Int } from '@nestjs/graphql'
import { CustomCloudProvider } from '../../../common/enums/custom-cloud-provider.enum'
import GraphQLJSON from 'graphql-type-json'
import { DashboardAssetResourceCategory } from '@common/types/dashboard-asset-resource-type'

@ObjectType()
class DashboardTopAssetData {
  @Field(() => GraphQLJSON, { nullable: false })
  resourceCategory: DashboardAssetResourceCategory

  @Field(() => Int, { nullable: false })
  total: number
}

@ObjectType()
export class DashboardTopAsset {
  @Field(() => CustomCloudProvider, { nullable: false })
  provider: CustomCloudProvider

  @Field(() => [DashboardTopAssetData], { nullable: false })
  assets: DashboardTopAssetData[]
}
