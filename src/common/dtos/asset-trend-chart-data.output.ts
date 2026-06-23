import { Field, Int, ObjectType, Float } from '@nestjs/graphql'

@ObjectType()
export class AssetTrendChartData {
  @Field(() => Int)
  asset?: number

  @Field(() => Float)
  cost?: number

  @Field(() => String)
  date?: string
}
