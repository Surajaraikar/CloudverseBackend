import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCountAggregate } from './cost-weekly-by-resource-type-count-aggregate.output';
import { CostWeeklyByResourceTypeAvgAggregate } from './cost-weekly-by-resource-type-avg-aggregate.output';
import { CostWeeklyByResourceTypeSumAggregate } from './cost-weekly-by-resource-type-sum-aggregate.output';
import { CostWeeklyByResourceTypeMinAggregate } from './cost-weekly-by-resource-type-min-aggregate.output';
import { CostWeeklyByResourceTypeMaxAggregate } from './cost-weekly-by-resource-type-max-aggregate.output';

@ObjectType()
export class AggregateCostWeeklyByResourceType {

    @Field(() => CostWeeklyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostWeeklyByResourceTypeCountAggregate;

    @Field(() => CostWeeklyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByResourceTypeAvgAggregate;

    @Field(() => CostWeeklyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostWeeklyByResourceTypeSumAggregate;

    @Field(() => CostWeeklyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostWeeklyByResourceTypeMinAggregate;

    @Field(() => CostWeeklyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostWeeklyByResourceTypeMaxAggregate;
}
