import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SavingsPlanSummaryEntity {
  @Field(() => Float)
  totalNetSavings: number

  @Field(() => Float)
  onDemand: number

  @Field(() => Float)
  savingsPlanSpend: number

  @Field(() => Float)
  totalPurchases: number

  @Field(() => Float)
  averageCoverage: number
}
