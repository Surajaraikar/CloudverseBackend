import { ObjectType, Field } from '@nestjs/graphql'
import { LookerDashboardEntity } from './looker-dashboard.entity'

@ObjectType()
export class MultipleLookerDashboardsEntity {
  @Field(() => [LookerDashboardEntity], { nullable: false })
  dashboards: LookerDashboardEntity[]
}
