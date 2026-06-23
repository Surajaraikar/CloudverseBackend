import { Field, Int, InputType } from '@nestjs/graphql'
import { GraphQLISODateTime } from '@nestjs/graphql'

@InputType()
export class FindManyTopServiceAnomalyInput {
  @Field(() => GraphQLISODateTime, { nullable: true, description: 'Specific date to get anomalies for. If not provided, will use date range.' })
  date?: Date

  @Field(() => GraphQLISODateTime, { nullable: true, description: 'Start date for date range. Used when date is not provided.' })
  startDate?: Date

  @Field(() => GraphQLISODateTime, { nullable: true, description: 'End date for date range. Used when date is not provided. Defaults to current date.' })
  endDate?: Date

  @Field(() => [String], { nullable: true, description: 'Filter by one or more service names' })
  serviceName?: string[]

  @Field(() => [String], { nullable: true, description: 'Filter by one or more severity values (High, Medium, Low)' })
  severity?: string[]

  @Field(() => Int, { defaultValue: 5, description: 'Number of services to return' })
  limit: number = 5

  @Field(() => Int, { defaultValue: 0, description: 'Offset for pagination' })
  offset: number = 0

  @Field(() => Int, { defaultValue: 1, description: 'Current page (derived from offset/limit if provided)' })
  currentPage: number = 1
} 