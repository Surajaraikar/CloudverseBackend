import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class CostProductCommonServiceDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  productId?: number

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
