import { Field, ObjectType } from '@nestjs/graphql'
import { PerformanceMetricsDataEntity } from './performance-metrics.entity'

@ObjectType()
export class ClickhouseMetricSeriesEntity {
  @Field(() => String)
  metricType: string

  @Field(() => String)
  unit: string

  @Field(() => String)
  statistic: string

  @Field(() => [PerformanceMetricsDataEntity], { nullable: true })
  data: PerformanceMetricsDataEntity[]
}

@ObjectType()
export class ClickhouseMetricsByCloudIdEntity {
  @Field(() => String)
  cloudId: string

  @Field(() => [ClickhouseMetricSeriesEntity], { nullable: true })
  metrics: ClickhouseMetricSeriesEntity[]
}
