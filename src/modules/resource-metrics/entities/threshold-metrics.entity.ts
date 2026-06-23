import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ThresholdMetricsEntity {
  @Field(() => String, { nullable: false })
  unit: string

  @Field(() => [PerformanceMetricsDataEntity], { nullable: true })
  data: PerformanceMetricsDataEntity[]

  @Field(() => String)
  statistic: string
}

@ObjectType()
export class PerformanceMetricsDataEntity {
  @Field(() => Float, { nullable: true })
  used?: number

  @Field(() => Float, { nullable: true })
  requested?: number

  @Field(() => Date, { nullable: false })
  date: Date
}
