import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CostDailyByProductEntity {
  @Field(() => Int)
  id!: number

  @Field(() => Float, { nullable: true })
  actualCostInUsd: number

  @Field(() => Float, { nullable: true })
  standardDeviation: number

  @Field(() => Float, { nullable: true })
  lowerControlLimit: number

  @Field(() => Float, { nullable: true })
  upperControlLimit: number

  @Field(() => Boolean, { nullable: true })
  isAnomaly: boolean

  @Field(() => Date)
  date!: Date

  @Field(() => Int)
  sampleSize!: number

  @Field(() => Float, { nullable: true })
  averageInUsd: number

  @Field(() => Float, { nullable: true })
  forecastInUsd: number

  @Field(() => String)
  currencyUnit: string // TODO: Change to enum

  @Field(() => Int)
  productId!: number

  @Field(() => Date)
  createdAt!: Date

  @Field(() => Date)
  updatedAt!: Date
}
