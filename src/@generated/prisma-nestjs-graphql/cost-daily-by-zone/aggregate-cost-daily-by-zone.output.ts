import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostDailyByZoneCountAggregate } from './cost-daily-by-zone-count-aggregate.output';
import { CostDailyByZoneAvgAggregate } from './cost-daily-by-zone-avg-aggregate.output';
import { CostDailyByZoneSumAggregate } from './cost-daily-by-zone-sum-aggregate.output';
import { CostDailyByZoneMinAggregate } from './cost-daily-by-zone-min-aggregate.output';
import { CostDailyByZoneMaxAggregate } from './cost-daily-by-zone-max-aggregate.output';

@ObjectType()
export class AggregateCostDailyByZone {

    @Field(() => CostDailyByZoneCountAggregate, {nullable:true})
    _count?: CostDailyByZoneCountAggregate;

    @Field(() => CostDailyByZoneAvgAggregate, {nullable:true})
    _avg?: CostDailyByZoneAvgAggregate;

    @Field(() => CostDailyByZoneSumAggregate, {nullable:true})
    _sum?: CostDailyByZoneSumAggregate;

    @Field(() => CostDailyByZoneMinAggregate, {nullable:true})
    _min?: CostDailyByZoneMinAggregate;

    @Field(() => CostDailyByZoneMaxAggregate, {nullable:true})
    _max?: CostDailyByZoneMaxAggregate;
}
