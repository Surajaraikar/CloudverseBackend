import { Field, ObjectType } from '@nestjs/graphql'
import { CustomCloudProvider } from '../../../common/enums/custom-cloud-provider.enum'
import { DashboardAssetData } from './dashboard-asset-data.entity'

@ObjectType()
export class DashboardAsset {
  @Field(() => CustomCloudProvider, { nullable: false })
  provider: CustomCloudProvider

  @Field(() => [DashboardAssetData], { nullable: false })
  assets: DashboardAssetData[]
}
