import { IsOptional, Min, Max } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class TopCommonServiceSpendAndSavingDto {
  @Field(() => Int, { defaultValue: 5 })
  @IsOptional()
  @Min(0)
  @Max(1000)
  numberOfNodes?: number

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
