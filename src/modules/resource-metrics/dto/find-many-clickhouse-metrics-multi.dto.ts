import { ArgsType, Field, GraphQLISODateTime } from '@nestjs/graphql'

@ArgsType()
export class FindManyClickhouseMetricsMultiDto {
  @Field(() => String, {
    nullable: false,
    description: 'The cloudId of the resource (ClickHouse path)',
  })
  cloudId: string

  @Field(() => [String], {
    nullable: false,
    description: 'Metric types to fetch from ClickHouse',
  })
  metricTypes: string[]

  @Field(() => GraphQLISODateTime, { nullable: true })
  startTime?: Date

  @Field(() => GraphQLISODateTime, { nullable: true })
  endTime?: Date
}
