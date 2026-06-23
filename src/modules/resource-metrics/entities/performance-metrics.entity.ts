import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PerformanceMetricsEntity {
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

  @Field(() => Float, { nullable: true })
  forecast?: number

  @Field(() => Date, { nullable: false })
  date: Date
}
