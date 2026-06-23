import { ObjectType, Field, Int, Float } from '@nestjs/graphql'

@ObjectType()
export class AnomalyThresholdEntity {
  @Field(() => Int)
  orgId!: number

  @Field(() => Float, { nullable: true })
  thresholdUsd?: number | null

  @Field(() => Float, { nullable: true })
  thresholdPercentage?: number | null

  @Field(() => String)
  thresholdLogic!: string

  @Field(() => Boolean)
  isCustom!: boolean

  @Field(() => Date)
  calculatedAt!: Date

  @Field(() => Date)
  createdAt!: Date

  @Field(() => Date)
  updatedAt!: Date
}
