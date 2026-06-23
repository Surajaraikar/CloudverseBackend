import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class CommonServiceDashboardDetailDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  commonServiceId: number

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
