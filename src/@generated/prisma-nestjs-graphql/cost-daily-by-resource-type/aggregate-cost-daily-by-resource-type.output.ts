import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCountAggregate } from './cost-daily-by-resource-type-count-aggregate.output';
import { CostDailyByResourceTypeAvgAggregate } from './cost-daily-by-resource-type-avg-aggregate.output';
import { CostDailyByResourceTypeSumAggregate } from './cost-daily-by-resource-type-sum-aggregate.output';
import { CostDailyByResourceTypeMinAggregate } from './cost-daily-by-resource-type-min-aggregate.output';
import { CostDailyByResourceTypeMaxAggregate } from './cost-daily-by-resource-type-max-aggregate.output';

@ObjectType()
export class AggregateCostDailyByResourceType {

    @Field(() => CostDailyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostDailyByResourceTypeCountAggregate;

    @Field(() => CostDailyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostDailyByResourceTypeAvgAggregate;

    @Field(() => CostDailyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostDailyByResourceTypeSumAggregate;

    @Field(() => CostDailyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostDailyByResourceTypeMinAggregate;

    @Field(() => CostDailyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostDailyByResourceTypeMaxAggregate;
}
