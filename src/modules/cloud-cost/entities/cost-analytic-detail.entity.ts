import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class BaseCostAnalyticDetail {
  @Field(() => String)
  provider: string

  @Field(() => Float)
  value: number

  @Field(() => String, { nullable: true })
  currencyUnit?: string
}
