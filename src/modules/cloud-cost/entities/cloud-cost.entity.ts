import { Field, ObjectType } from '@nestjs/graphql'
import { AggregateCostRangeTimeOutput } from '../dto/aggregate-cost-range-time.output'
import { PotentialSavingCurrentMonthByProviderOutput } from '../dto/potential-saving-current-month-by-provider.output'
import { PotentialSavingRangeTimeOutput } from '../dto/potential-saving-range-time.output'
import { TotalCostRangeTimeOutput } from '../dto/total-cost-range-time.output'

@ObjectType()
export class CloudCostEntity {
  @Field(() => AggregateCostRangeTimeOutput, { nullable: true })
  costCurrentAndLastMonthByProvider?: AggregateCostRangeTimeOutput

  @Field(() => PotentialSavingCurrentMonthByProviderOutput, { nullable: true })
  potentialSavingCurrentMonthByProvider?: PotentialSavingCurrentMonthByProviderOutput

  @Field(() => [TotalCostRangeTimeOutput], { nullable: true })
  totalCostByRangeTime?: TotalCostRangeTimeOutput[]

  @Field(() => [PotentialSavingRangeTimeOutput], { nullable: true })
  potentialSavingByRangeTime?: PotentialSavingRangeTimeOutput[]
}
