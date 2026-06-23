import { ArgsType, Field, GraphQLISODateTime, Int } from '@nestjs/graphql'

@ArgsType()
export class FindManyClickhouseMetricsByCloudIdDto {
  @Field(() => String, {
    nullable: false,
    description: 'The cloudId of the resource (ClickHouse path)',
  })
  cloudId: string

  @Field(() => String, { nullable: true })
  granularity?: string

  @Field(() => GraphQLISODateTime, { nullable: true })
  startTime?: Date

  @Field(() => GraphQLISODateTime, { nullable: true })
  endTime?: Date

  @Field(() => [String], { nullable: true })
  metricTypes?: string[]

  @Field(() => Int, { nullable: true })
  takeMetrics?: number
}
