import { ArgsType, Field, GraphQLISODateTime } from '@nestjs/graphql'

@ArgsType()
export class FindManyClickhouseMetricTypesDto {
  @Field(() => String, {
    nullable: false,
    description: 'The cloudId of the resource (ClickHouse path)',
  })
  cloudId: string

  @Field(() => GraphQLISODateTime, { nullable: true })
  startTime?: Date

  @Field(() => GraphQLISODateTime, { nullable: true })
  endTime?: Date
}
