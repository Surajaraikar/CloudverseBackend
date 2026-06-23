import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostWeeklyByRegionCountAggregate } from './cost-weekly-by-region-count-aggregate.output';
import { CostWeeklyByRegionAvgAggregate } from './cost-weekly-by-region-avg-aggregate.output';
import { CostWeeklyByRegionSumAggregate } from './cost-weekly-by-region-sum-aggregate.output';
import { CostWeeklyByRegionMinAggregate } from './cost-weekly-by-region-min-aggregate.output';
import { CostWeeklyByRegionMaxAggregate } from './cost-weekly-by-region-max-aggregate.output';

@ObjectType()
export class AggregateCostWeeklyByRegion {

    @Field(() => CostWeeklyByRegionCountAggregate, {nullable:true})
    _count?: CostWeeklyByRegionCountAggregate;

    @Field(() => CostWeeklyByRegionAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByRegionAvgAggregate;

    @Field(() => CostWeeklyByRegionSumAggregate, {nullable:true})
    _sum?: CostWeeklyByRegionSumAggregate;

    @Field(() => CostWeeklyByRegionMinAggregate, {nullable:true})
    _min?: CostWeeklyByRegionMinAggregate;

    @Field(() => CostWeeklyByRegionMaxAggregate, {nullable:true})
    _max?: CostWeeklyByRegionMaxAggregate;
}
