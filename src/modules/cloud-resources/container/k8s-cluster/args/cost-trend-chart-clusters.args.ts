import { IsDate, IsNotEmpty } from 'class-validator'
import { Field, InputType } from '@nestjs/graphql'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'

@InputType()
export class CostTrendChartClustersQueryDto {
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
