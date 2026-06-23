import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class SummarizeCostAnomalyBaseArgs {
  @Field(() => Int, {
    description: 'Organization ID',
  })
  orgId?: number

  @Field(() => Date, {
    description: 'From date',
  })
  fromDate: Date

  @Field(() => Date, {
    description: 'To date',
  })
  toDate: Date
}
