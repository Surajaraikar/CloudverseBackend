import { Field, ObjectType } from '@nestjs/graphql'
import { PerformanceMetricsDataEntity } from './performance-metrics.entity'

@ObjectType()
export class ClickhouseMetricGranularitySeriesEntity {
  @Field(() => String)
  granularity: string

  @Field(() => [PerformanceMetricsDataEntity], { nullable: true })
  data: PerformanceMetricsDataEntity[]
}

@ObjectType()
export class ClickhouseMetricSeriesWithGranularityEntity {
  @Field(() => String)
  metricType: string

  @Field(() => String)
  unit: string

  @Field(() => String)
  statistic: string

  @Field(() => [ClickhouseMetricGranularitySeriesEntity], { nullable: true })
  series: ClickhouseMetricGranularitySeriesEntity[]
}

@ObjectType()
export class ClickhouseMetricsMultiGranularityEntity {
  @Field(() => String)
  cloudId: string

  @Field(() => [ClickhouseMetricSeriesWithGranularityEntity], {
    nullable: true,
  })
  metrics: ClickhouseMetricSeriesWithGranularityEntity[]
}
