import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class TopProductSpendAndSaving {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => Float)
  spend: number

  @Field(() => Float, { nullable: true })
  commonServiceSpend?: number

  @Field(() => Float, { nullable: true })
  potentialSaving?: number

  @Field(() => String)
  currencyUnit: string
}
