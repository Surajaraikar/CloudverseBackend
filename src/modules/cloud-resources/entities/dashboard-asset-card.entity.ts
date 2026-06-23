import { Field, ObjectType, registerEnumType } from '@nestjs/graphql'
import { CustomCloudProvider } from '../../../common/enums/custom-cloud-provider.enum'

@ObjectType()
export class AssetDashboardCard {
  @Field(() => CustomCloudProvider, { nullable: false })
  provider: CustomCloudProvider

  @Field(() => Number, { nullable: false })
  running: number

  @Field(() => Number, { nullable: false })
  hasAlert: number

  @Field(() => Number, { nullable: false })
  stopped: number

  @Field(() => Number, { nullable: false })
  total: number

  @Field(() => assetDashboardStatus, { nullable: false })
  status: assetDashboardStatus
}

export enum assetDashboardStatus {
  HEALTHY = 'HEALTHY',
  ALERT = 'ALERT',
  CRITICAL = 'CRITICAL',
}

registerEnumType(assetDashboardStatus, {
  name: 'AssetDashboardStatus',
  description: 'AssetDashboardStatus',
})
