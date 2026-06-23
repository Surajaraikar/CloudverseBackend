import { Field, ObjectType, Float } from '@nestjs/graphql'
import { BasePerspectiveAnomaliesEntity } from './base-perspective-anomolies.entity'

@ObjectType()
export class CustomerPerspectiveAnomaliesEntity extends BasePerspectiveAnomaliesEntity {
  // ? Total cost for the last 7 days
  @Field(() => Float, {
    nullable: false,
    description: 'Total cost for the last 7 days',
  })
  totalCost: number

  // ? Month-to-date cost value
  @Field(() => Float, {
    nullable: false,
    description: 'Month-to-date total cost value',
  })
  totalCostImpact: number
}
