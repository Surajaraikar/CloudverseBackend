import { Field, Float, ObjectType } from '@nestjs/graphql'
import { IsInt, IsPositive } from 'class-validator'

@ObjectType()
export class CreditAllocationSummaryCardEntity {
  @IsInt()
  @IsPositive()
  @Field(() => Float)
  total: number
}
