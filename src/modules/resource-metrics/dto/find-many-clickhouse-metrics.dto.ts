import { ArgsType, Field, GraphQLISODateTime } from '@nestjs/graphql'

@ArgsType()
export class FindManyClickhouseMetricsDto {
  @Field(() => String, {
    nullable: false,
    description: 'The cloudId of the resource (ClickHouse path)',
  })
  cloudId: string

  @Field(() => String, {
    nullable: false,
    description: 'The metricType value in ClickHouse',
  })
  metricType: string

  @Field(() => String, { nullable: false })
  granularity: string

  @Field(() => GraphQLISODateTime, { nullable: true })
  startTime?: Date

  @Field(() => GraphQLISODateTime, { nullable: true })
  endTime?: Date
}
