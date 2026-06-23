import { Field, Int, ObjectType } from '@nestjs/graphql'
import {
  SchedulerTimingDto,
  SchedulerTimingInterface,
} from '../dto/job-timing.dto'
import GraphQLJSON from 'graphql-type-json'
import { JobDataType } from '../dto/create-job-schedule-cronicle.input'

@ObjectType()
export class JobScheduleModel {
  @Field(() => Int)
  id: number

  @Field(() => String, { nullable: true })
  scheduleJobId?: string

  @Field(() => Int)
  integrationId: number

  @Field(() => String)
  name: string

  @Field(() => SchedulerTimingDto)
  timing: SchedulerTimingInterface

  @Field(() => GraphQLJSON, { nullable: false })
  jobData: JobDataType

  @Field(() => String)
  timezone: string

  @Field(() => String)
  jobType: string

  @Field(() => String)
  status: string

  @Field(() => String)
  createdAt: string
}
