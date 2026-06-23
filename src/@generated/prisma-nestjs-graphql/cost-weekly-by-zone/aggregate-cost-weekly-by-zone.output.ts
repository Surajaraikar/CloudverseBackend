import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostWeeklyByZoneCountAggregate } from './cost-weekly-by-zone-count-aggregate.output';
import { CostWeeklyByZoneAvgAggregate } from './cost-weekly-by-zone-avg-aggregate.output';
import { CostWeeklyByZoneSumAggregate } from './cost-weekly-by-zone-sum-aggregate.output';
import { CostWeeklyByZoneMinAggregate } from './cost-weekly-by-zone-min-aggregate.output';
import { CostWeeklyByZoneMaxAggregate } from './cost-weekly-by-zone-max-aggregate.output';

@ObjectType()
export class AggregateCostWeeklyByZone {

    @Field(() => CostWeeklyByZoneCountAggregate, {nullable:true})
    _count?: CostWeeklyByZoneCountAggregate;

    @Field(() => CostWeeklyByZoneAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByZoneAvgAggregate;

    @Field(() => CostWeeklyByZoneSumAggregate, {nullable:true})
    _sum?: CostWeeklyByZoneSumAggregate;

    @Field(() => CostWeeklyByZoneMinAggregate, {nullable:true})
    _min?: CostWeeklyByZoneMinAggregate;

    @Field(() => CostWeeklyByZoneMaxAggregate, {nullable:true})
    _max?: CostWeeklyByZoneMaxAggregate;
}
