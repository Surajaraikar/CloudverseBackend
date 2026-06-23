import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyByRegionCountAggregate } from './cost-monthly-by-region-count-aggregate.output';
import { CostMonthlyByRegionAvgAggregate } from './cost-monthly-by-region-avg-aggregate.output';
import { CostMonthlyByRegionSumAggregate } from './cost-monthly-by-region-sum-aggregate.output';
import { CostMonthlyByRegionMinAggregate } from './cost-monthly-by-region-min-aggregate.output';
import { CostMonthlyByRegionMaxAggregate } from './cost-monthly-by-region-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthlyByRegion {

    @Field(() => CostMonthlyByRegionCountAggregate, {nullable:true})
    _count?: CostMonthlyByRegionCountAggregate;

    @Field(() => CostMonthlyByRegionAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByRegionAvgAggregate;

    @Field(() => CostMonthlyByRegionSumAggregate, {nullable:true})
    _sum?: CostMonthlyByRegionSumAggregate;

    @Field(() => CostMonthlyByRegionMinAggregate, {nullable:true})
    _min?: CostMonthlyByRegionMinAggregate;

    @Field(() => CostMonthlyByRegionMaxAggregate, {nullable:true})
    _max?: CostMonthlyByRegionMaxAggregate;
}
