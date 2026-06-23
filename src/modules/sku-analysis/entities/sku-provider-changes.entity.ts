import { ObjectType, Field, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class SkuProviderChanges {
  @Field(() => [PriceByProviderChange])
  results: PriceByProviderChange[]
}

@ObjectType()
class PriceByProviderChange {
  @Field(() => String)
  provider: string

  @Field(() => String)
  name: string

  @Field(() => String)
  regionId: string

  @Field(() => String, { nullable: true })
  operatingSystem?: string

  @Field(() => String, { nullable: true })
  databaseEngine?: string

  @Field(() => Int)
  vCPUs: number

  @Field(() => Int)
  memoryInMB: number

  @Field(() => Float)
  pricePerHour: number

  @Field(() => Float)
  pricePerMonth: number

  @Field(() => String)
  paymentType: string
}
