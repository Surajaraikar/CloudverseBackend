import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class TopProductSpendAnalysis {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => Float, { nullable: true })
  totalCost: number

  @Field(() => Float, { nullable: true })
  commonServiceCost: number

  @Field(() => Float, { nullable: true })
  compute: number

  @Field(() => Float, { nullable: true })
  storage: number

  @Field(() => Float, { nullable: true })
  network: number

  @Field(() => Float, { nullable: true })
  paas: number

  @Field(() => Float, { nullable: true })
  rest: number
}
