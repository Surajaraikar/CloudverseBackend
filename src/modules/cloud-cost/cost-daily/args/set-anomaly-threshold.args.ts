import { Field, Float, InputType, Int } from '@nestjs/graphql'
import { IsBoolean, IsEnum, IsNumber, IsOptional } from 'class-validator'

@InputType()
export class SetAnomalyThresholdInput {
  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  thresholdUsd?: number

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  thresholdPercentage?: number

  @Field(() => String, { nullable: true })
  @IsEnum(['AND', 'OR'])
  @IsOptional()
  logic?: 'AND' | 'OR'

  @Field(() => Int, { nullable: true })
  @IsNumber()
  @IsOptional()
  recomputeDays?: number

  @Field(() => Boolean, { nullable: true })
  @IsBoolean()
  @IsOptional()
  generateInsights?: boolean
}