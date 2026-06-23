import { ObjectType, Field, Float } from '@nestjs/graphql'

@ObjectType()
export class SkuRegionChanges {
  @Field(() => [PriceByRegionChange])
  results: PriceByRegionChange[]
}

@ObjectType()
class PriceByRegionChange {
  @Field(() => String)
  regionId: string

  @Field(() => String)
  regionName: string

  @Field(() => Float)
  instancePrice: number

  @Field(() => Float)
  priceDiffPercent: number
}
