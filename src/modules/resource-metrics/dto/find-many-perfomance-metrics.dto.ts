import { ArgsType, Field, Int, GraphQLISODateTime } from '@nestjs/graphql'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

@ArgsType()
export class FindManyPerformanceMetricsDto {
  @Field(() => Int, {
    nullable: true,
    description: 'The id of the resource data',
  })
  resourceId?: number

  @Field(() => String, {
    nullable: true,
    description: 'The cloudId of the resource (ClickHouse path)',
  })
  cloudId?: string

  @Field(() => String, {
    nullable: true,
    description: 'Substring match against cloudId to resolve cloudId (ClickHouse path)',
  })
  cloudName?: string

  @Field(() => String, { nullable: false })
  granularity: string

  @Field(() => PerformanceMetricsTypeEnum, { nullable: false })
  type: PerformanceMetricsTypeEnum

  @Field(() => GraphQLISODateTime, { nullable: true })
  startTime: Date

  @Field(() => GraphQLISODateTime, { nullable: true })
  endTime: Date

  @Field(() => Int, { nullable: true })
  take?: number
}
