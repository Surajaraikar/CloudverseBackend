import GraphQLJSON from 'graphql-type-json'
import { InputType, Int, Field } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString } from 'class-validator'
import { SchedulerTimingInterface } from './job-timing.dto'

@InputType()
export class CreateJobScheduleInput {
  @Field(() => Int, { nullable: false })
  integrationId: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String, { nullable: false })
  jobType?: string

  @Field(() => String, { nullable: false })
  timezone: string

  @Field(() => GraphQLJSON, { nullable: true })
  timing?: SchedulerTimingInterface

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date
}

@InputType()
export class CreateReportJobScheduleInput {
  @Field(() => Int, { nullable: false })
  objectId: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String, { nullable: false })
  jobType?: string

  @Field(() => String, { nullable: false })
  timezone: string

  @Field(() => GraphQLJSON, { nullable: true })
  timing?: SchedulerTimingInterface

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date
}

@InputType()
export class CreateScheduleReportJobScheduleInput {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  reportDefinitionId: number

  @Field(() => String, { nullable: false })
  @IsString()
  name: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  description?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  timezone?: string

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  timing?: SchedulerTimingInterface
}
