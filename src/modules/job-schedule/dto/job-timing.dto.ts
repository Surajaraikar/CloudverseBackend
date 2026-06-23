import { Field, Int, ObjectType } from '@nestjs/graphql'

export interface SchedulerTimingInterface {
  frequency?: string
  hours?: number[]
  minutes?: number[]
  weekdays?: number[]
  months?: number[]
  days?: number[]
  startDate?: string
  endDate?: string
}

@ObjectType()
export class SchedulerTimingDto {
  @Field(() => String, { nullable: true })
  frequency: string

  @Field(() => [Int], { nullable: true })
  hours?: number[]

  @Field(() => [Int], { nullable: true })
  minutes?: number[]

  @Field(() => [Int], { nullable: true })
  weekdays?: number[]

  @Field(() => [Int], { nullable: true })
  days?: number[]

  @Field(() => String, { nullable: true })
  startDate?: string

  @Field(() => String, { nullable: true })
  endDate?: string
}
