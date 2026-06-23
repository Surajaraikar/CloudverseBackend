import { ArgsType, Field, Int } from '@nestjs/graphql'
import {ThresholdResourceEnum} from "@common/enums/threshold-resource.enum";

@ArgsType()
export class FindManyThresholdMetricsDto {
  @Field(() => Int, {
    nullable: true,
    description: 'The id of the resource data',
  })
  resourceId?: number

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => String, { nullable: true })
  resourceCloudId?: string

  @Field(() => Date, { nullable: true })
  startTime?: Date

  @Field(() => Date, { nullable: true })
  endTime?: Date

  @Field(() => Int, { nullable: true })
  take?: number

  @Field(() => Int, { nullable: true })
  forecastDays?: number
}
