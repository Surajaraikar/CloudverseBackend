import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

@ArgsType()
export class ChargebackOverviewInput {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  year?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => Int, { nullable: true, defaultValue: 5 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  topLimit?: number
}
