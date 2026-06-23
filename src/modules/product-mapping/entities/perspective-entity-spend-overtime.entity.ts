import { Field, ObjectType } from '@nestjs/graphql'
import { Float } from '@nestjs/graphql'

@ObjectType()
export class PerspectiveEntitySpendOvertime {
  @Field(() => Date)
  date: Date

  @Field(() => Float, { nullable: true })
  trueCost?: number

  @Field(() => Float, { nullable: true })
  budget?: number

  @Field(() => Float, { nullable: true })
  onDemandCost?: number

  @Field(() => Float, { nullable: true })
  credit?: number

  @Field(() => Float, { nullable: true })
  commonCost?: number

  @Field(() => Float, { nullable: true })
  tax?: number
}

export type CachedPerspectiveEntitySpendOvertime = {
  date: string
  trueCost?: number
  onDemandCost?: number
  budget?: number
}
