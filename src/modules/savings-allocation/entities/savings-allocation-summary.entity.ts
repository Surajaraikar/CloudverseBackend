import { Field, Float, ObjectType } from '@nestjs/graphql'
import { Min } from 'class-validator'

@ObjectType()
export class SavingsAllocationSummaryEntity {
  @Min(0)
  @Field(() => Float)
  monthlyTotalSavings: number
}
