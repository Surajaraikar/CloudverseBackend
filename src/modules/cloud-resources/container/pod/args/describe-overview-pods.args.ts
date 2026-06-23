import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsPositive } from 'class-validator'

@ArgsType()
export class DescribeOverviewPodsArgs {
  @Field(() => Int, { nullable: true })
  @IsPositive()
  podId?: number
}
