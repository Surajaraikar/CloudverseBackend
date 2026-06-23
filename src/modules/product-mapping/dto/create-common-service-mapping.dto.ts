import { Field, InputType, Int, Float } from '@nestjs/graphql'
import { IsNumber, IsEnum } from 'class-validator'
import { CommonServiceAllocationMode } from '@prisma/client'

@InputType()
export class CreateCommonServiceMappingDto {
  @IsNumber()
  @Field(() => Int, { nullable: false })
  commonServiceId: number

  @IsEnum(CommonServiceAllocationMode)
  @Field(() => CommonServiceAllocationMode, { nullable: false })
  type: CommonServiceAllocationMode

  @IsNumber()
  @Field(() => Float, { nullable: false })
  percentValue: number
}
