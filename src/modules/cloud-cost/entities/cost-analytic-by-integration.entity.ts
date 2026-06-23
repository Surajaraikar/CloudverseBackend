import { Field, ObjectType, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class CostAnalyticByIntegration {
  @Field(() => String)
  name?: string

  @Field(() => Int)
  accountId: number

  @Field(() => String, { nullable: true })
  id?: string

  @Field(() => Float, { nullable: true })
  prev?: number

  @Field(() => Float, { nullable: true })
  diff?: number

  @Field(() => Float)
  current: number

  @Field(() => String)
  provider: string

  @Field(() => String)
  currencyUnit: string
}
