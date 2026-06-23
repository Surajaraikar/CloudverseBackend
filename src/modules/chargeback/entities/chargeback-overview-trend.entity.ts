import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

import { ChargebackTrendGranularity } from '../dto/chargeback-overview-trend.input'

@ObjectType()
export class ChargebackOverviewTrendPointEntity {
  @Field(() => Date)
  periodStart: Date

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
export class ChargebackOverviewTrendEntity {
  @Field(() => Int)
  orgId: number

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => ChargebackTrendGranularity)
  granularity: ChargebackTrendGranularity

  @Field(() => [ChargebackOverviewTrendPointEntity])
  points: ChargebackOverviewTrendPointEntity[]
}
