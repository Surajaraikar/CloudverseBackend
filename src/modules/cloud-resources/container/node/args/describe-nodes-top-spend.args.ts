import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsOptional, Min, Max } from 'class-validator'

@ArgsType()
export class DescribeNodesTopSpendArgs {
  @Field(() => Int, { nullable: true, defaultValue: 5 })
  @IsOptional()
  @Min(0)
  @Max(1000)
  numberOfNodes?: number
}
