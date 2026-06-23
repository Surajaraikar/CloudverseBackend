import { Field, ObjectType, Float } from '@nestjs/graphql'
import { BasePerspectiveAnomaliesEntity } from './base-perspective-anomolies.entity'

@ObjectType()
export class ProductPerspectiveAnomaliesEntity extends BasePerspectiveAnomaliesEntity {
  @Field(() => Float, {
    nullable: false,
  })
  avgCostInUsd: number

  @Field(() => Float, {
    nullable: false,
  })
  mtdCostInUsd: number
}
