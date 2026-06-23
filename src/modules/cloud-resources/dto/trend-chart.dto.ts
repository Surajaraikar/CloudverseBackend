import { IsDate, IsOptional, IsNotEmpty } from 'class-validator'
import { Field, InputType, Int } from '@nestjs/graphql'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import { AssetTrendChartQueryFilterDto } from './trend-chart-filter.dto'

@InputType()
export class AssetTrendChartQueryDto {
  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  providers?: boolean

  @IsOptional()
  @Field(() => Int, { nullable: true })
  drilldownId?: number

  @IsOptional()
  @Field(() => AssetTrendChartQueryFilterDto, { nullable: true })
  filter?: AssetTrendChartQueryFilterDto

  @IsDate()
  @IsNotEmpty()
  @Field(() => Date)
  startDate: Date

  @IsDate()
  @IsNotEmpty()
  @Field(() => Date)
  endDate: Date

  @IsNotEmpty()
  @Field(() => TrendChartTypeEnum, { nullable: false })
  type: TrendChartTypeEnum
}
