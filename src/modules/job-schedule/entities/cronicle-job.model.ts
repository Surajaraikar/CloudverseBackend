import { Field, ObjectType, Int } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'
import { SchedulerTimingInterface } from '../dto/job-timing.dto'

@ObjectType()
export class CronicleJobModel {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => String)
  description: string

  @Field(() => String)
  jobType: string

  @Field(() => GraphQLJSON)
  jobData: object

  @Field(() => String)
  timing: SchedulerTimingInterface

  @Field(() => String)
  timezone: string
}
