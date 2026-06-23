import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class LoadCostDailyDto {
  @Field(() => String, { nullable: true })
  @IsOptional()
  startDate?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  endDate?: string

  @Field(() => [String], { nullable: true })
  @IsOptional()
  aggregations?: string[]

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isBulk?: boolean
}
