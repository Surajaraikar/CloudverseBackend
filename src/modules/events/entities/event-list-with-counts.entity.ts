import { Field, Int, ObjectType } from '@nestjs/graphql'
import { CostDailyByTenantPredEntity } from '@modules/cloud-cost/cost-daily/entities/cost-daily-by-tenant-pred.entity'
import { PredictiveTenantAnomalyWithEventsEntity } from './predictive-tenant-anomaly-with-events.entity'
import { EventEntity } from './event.entity'

@ObjectType()
export class EventListWithCountsEntity {
  @Field(() => [EventEntity])
  items!: EventEntity[]

  @Field(() => [CostDailyByTenantPredEntity], { nullable: true })
  unlinkedPredictiveAnomaliesCurrentMonth?: CostDailyByTenantPredEntity[]

  @Field(() => Int)
  unlinkedPredictiveAnomaliesCount!: number

  @Field(() => [PredictiveTenantAnomalyWithEventsEntity], { nullable: true })
  predictiveAnomaliesCurrentMonth?: PredictiveTenantAnomalyWithEventsEntity[]

  @Field(() => Int)
  linkedPredictiveAnomaliesCount!: number

  @Field(() => Int)
  totalCount!: number

  @Field(() => Int)
  markedCount!: number
}
