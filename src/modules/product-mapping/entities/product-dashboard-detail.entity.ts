import { GraphQLJSON } from 'graphql-type-json'
import { Field, Float, ObjectType } from '@nestjs/graphql'
import { DashboardAssetSummaryType } from '../../../common/types/dashboard-asset-summary'
import { AggregateCostRangeTimeOutput } from '../../cloud-cost/dto/aggregate-cost-range-time.output'
import { CostResult } from './asset-cost.entity'
import { IsOptional } from 'class-validator'

@ObjectType()
export class ProductDashboardDetailEntity {
  @Field(() => [GraphQLJSON], { nullable: false })
  asset?: DashboardAssetSummaryType[]

  @Field(() => AggregateCostRangeTimeOutput, {
    description: 'Cost current and last month of the resource',
  })
  trueCost: AggregateCostRangeTimeOutput

  @Field(() => AggregateCostRangeTimeOutput, {
    description: 'Cost current and last month of the resource',
    nullable: true,
  })
  onDemandCost?: AggregateCostRangeTimeOutput

  @Field(() => Float, { nullable: true })
  budgetAmount?: number

  @IsOptional()
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  currentTax?: number

  @IsOptional()
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  prevTax?: number
}

@ObjectType()
export class ProductDetailEntity {
  @Field(() => AggregateCostRangeTimeOutput, {
    description: 'Cost current and last month of the resource',
  })
  cost: AggregateCostRangeTimeOutput

  @Field(() => Float, { nullable: true })
  budgetAmount?: number

  @Field(() => [GraphQLJSON], { nullable: true })
  spendTrend?: CostResult[]
}
