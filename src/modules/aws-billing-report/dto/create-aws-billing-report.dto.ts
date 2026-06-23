import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString } from 'class-validator'

@ArgsType()
export class CreateManyAwsBillingReportDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  startDate?: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  endDate?: string
}
