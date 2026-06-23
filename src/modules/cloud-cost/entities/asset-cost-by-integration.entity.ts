import { Field, ObjectType, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class AssetCostByIntegration {
  @Field(() => Int)
  id: number

  @Field(() => Float)
  cost: number

  @Field(() => String)
  name: string

  @Field(() => String)
  currencyUnit: string

  @Field(() => String)
  account: string

  @Field(() => String)
  provider: string

  @Field(() => String)
  region: string

  @Field(() => String)
  category: string

  @Field(() => String)
  status: string
}
