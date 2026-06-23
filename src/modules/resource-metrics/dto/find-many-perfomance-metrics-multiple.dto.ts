import { ArgsType, Field, Int } from '@nestjs/graphql'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

@ArgsType()
export class FindManyPerformanceMetricsMultipleDto {
  @Field(() => [Int], { nullable: true })
  resourceIds?: number[]

  @Field(() => [String], { nullable: true })
  cloudIds?: string[]

  @Field(() => String, { nullable: false })
  granularity: string

  @Field(() => PerformanceMetricsTypeEnum, { nullable: false })
  type: PerformanceMetricsTypeEnum

  @Field(() => Date, { nullable: true })
  startTime: Date

  @Field(() => Date, { nullable: true })
  endTime: Date

  @Field(() => Int, { nullable: true })
  take?: number
}
