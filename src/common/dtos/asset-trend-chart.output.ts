import { Field, ObjectType } from '@nestjs/graphql'
import { AssetTrendChartData } from './asset-trend-chart-data.output'

@ObjectType()
export class AssetTrendChart {
  @Field(() => String)
  name?: string

  @Field(() => Number, { nullable: true })
  drilldownId?: number

  @Field(() => [AssetTrendChartData])
  data: AssetTrendChartData[] | []
}
