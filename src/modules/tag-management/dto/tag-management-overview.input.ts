import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsInt, IsOptional, Max, Min } from 'class-validator'

@ArgsType()
export class TagManagementOverviewInput {
  @Field(() => Int, { nullable: true, defaultValue: 10000 })
  @IsOptional()
  @IsInt()
  @Min(100)
  @Max(50000)
  sampleLimit?: number
}
