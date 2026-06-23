import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ChargebackOverviewCardEntity {
  @Field(() => Float)
  current: number

  @Field(() => Float)
  lastMonth: number

  @Field(() => Float)
  percentageOfTotal: number

  @Field(() => Float)
  vsLastMonthPercentage: number
}

@ObjectType()
export class ChargebackOverviewSummaryEntity {
  @Field(() => ChargebackOverviewCardEntity)
  totalCost: ChargebackOverviewCardEntity

  @Field(() => ChargebackOverviewCardEntity)
  allocatedCost: ChargebackOverviewCardEntity

  @Field(() => ChargebackOverviewCardEntity)
  unallocatedCost: ChargebackOverviewCardEntity

  @Field(() => ChargebackOverviewCardEntity)
  sharedCost: ChargebackOverviewCardEntity
}

@ObjectType()
export class ChargebackMonthlyTrendEntity {
  @Field(() => Date)
  month: Date

  @Field(() => Float)
  totalCost: number

  @Field(() => Float)
  allocatedCost: number

  @Field(() => Float)
  unallocatedCost: number

  @Field(() => Float)
  sharedCost: number
}

@ObjectType()
export class ChargebackTopCostItemEntity {
  @Field(() => String)
  name: string

  @Field(() => Float)
  currentCost: number

  @Field(() => Float)
  lastMonthCost: number

  @Field(() => Float)
  percentageOfTotal: number

  @Field(() => Float)
  percentageOfSection: number

  @Field(() => Float)
  vsLastMonthPercentage: number
}

@ObjectType()
export class ChargebackTopSectionEntity {
  @Field(() => Float)
  currentTotal: number

  @Field(() => Float)
  lastMonthTotal: number

  @Field(() => Float)
  percentageOfTotal: number

  @Field(() => Float)
  vsLastMonthPercentage: number

  @Field(() => [ChargebackTopCostItemEntity])
  items: ChargebackTopCostItemEntity[]
}

@ObjectType()
export class ChargebackOverviewEntity {
  @Field(() => Int)
  orgId: number

  @Field(() => Int)
  year: number

  @Field(() => Int)
  month: number

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => ChargebackOverviewSummaryEntity)
  summary: ChargebackOverviewSummaryEntity

  @Field(() => ChargebackTopSectionEntity)
  topCostCenters: ChargebackTopSectionEntity

  @Field(() => ChargebackTopSectionEntity)
  topSharedCosts: ChargebackTopSectionEntity
}
