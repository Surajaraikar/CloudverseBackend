import { ObjectType, Field, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class SkuPlatformChanges {
  @Field(() => [PriceByPlatformChange])
  results: PriceByPlatformChange[]
}

@ObjectType()
class PriceByPlatformChange {
  @Field(() => String)
  name: string

  @Field(() => Int)
  vCPUs: number

  @Field(() => Int)
  memoryInMB: number

  @Field(() => String, { nullable: true })
  processor?: string

  @Field(() => String, { nullable: true })
  operatingSystem?: string

  @Field(() => String, { nullable: true })
  databaseEngine?: string

  @Field(() => Float)
  price: number

  @Field(() => Float)
  priceDiffPercent: number
}
