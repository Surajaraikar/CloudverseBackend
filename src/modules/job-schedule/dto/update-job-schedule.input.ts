import {
  CreateJobScheduleInput,
  CreateScheduleReportJobScheduleInput,
} from './create-job-schedule.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'
import { SchedulerTimingInterface } from './job-timing.dto'

@InputType()
export class UpdateJobScheduleInput extends PartialType(
  CreateJobScheduleInput,
) {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String, { nullable: true })
  jobType?: string

  @Field(() => String, { nullable: true })
  timezone?: string

  @Field(() => GraphQLJSON, { nullable: true })
  timing?: SchedulerTimingInterface

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date

  @Field(() => String, { nullable: true })
  status?: 'ACTIVE' | 'INACTIVE'
}

@InputType()
export class UpdateScheduleReportJobScheduleInput extends PartialType(
  CreateScheduleReportJobScheduleInput,
) {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: true })
  status?: 'ACTIVE' | 'INACTIVE'
}
