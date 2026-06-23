import { Field, ObjectType, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class PerspectiveCostShareDetail {
  @Field(() => Int, { nullable: true })
  productId: number

  @Field(() => Int, { nullable: true })
  percentage?: number
}

@ObjectType()
export class PerspectiveUpdateByCostShare {
  @Field(() => [PerspectiveCostShareDetail], { nullable: true })
  update: PerspectiveCostShareDetail[]

  @Field(() => Float, { nullable: true })
  percentage?: number
}
