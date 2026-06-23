import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostDailyByRegionCountAggregate } from './cost-daily-by-region-count-aggregate.output';
import { CostDailyByRegionAvgAggregate } from './cost-daily-by-region-avg-aggregate.output';
import { CostDailyByRegionSumAggregate } from './cost-daily-by-region-sum-aggregate.output';
import { CostDailyByRegionMinAggregate } from './cost-daily-by-region-min-aggregate.output';
import { CostDailyByRegionMaxAggregate } from './cost-daily-by-region-max-aggregate.output';

@ObjectType()
export class AggregateCostDailyByRegion {

    @Field(() => CostDailyByRegionCountAggregate, {nullable:true})
    _count?: CostDailyByRegionCountAggregate;

    @Field(() => CostDailyByRegionAvgAggregate, {nullable:true})
    _avg?: CostDailyByRegionAvgAggregate;

    @Field(() => CostDailyByRegionSumAggregate, {nullable:true})
    _sum?: CostDailyByRegionSumAggregate;

    @Field(() => CostDailyByRegionMinAggregate, {nullable:true})
    _min?: CostDailyByRegionMinAggregate;

    @Field(() => CostDailyByRegionMaxAggregate, {nullable:true})
    _max?: CostDailyByRegionMaxAggregate;
}
