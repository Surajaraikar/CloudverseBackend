import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCountAggregate } from './cost-monthly-by-resource-type-count-aggregate.output';
import { CostMonthlyByResourceTypeAvgAggregate } from './cost-monthly-by-resource-type-avg-aggregate.output';
import { CostMonthlyByResourceTypeSumAggregate } from './cost-monthly-by-resource-type-sum-aggregate.output';
import { CostMonthlyByResourceTypeMinAggregate } from './cost-monthly-by-resource-type-min-aggregate.output';
import { CostMonthlyByResourceTypeMaxAggregate } from './cost-monthly-by-resource-type-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthlyByResourceType {

    @Field(() => CostMonthlyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostMonthlyByResourceTypeCountAggregate;

    @Field(() => CostMonthlyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByResourceTypeAvgAggregate;

    @Field(() => CostMonthlyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostMonthlyByResourceTypeSumAggregate;

    @Field(() => CostMonthlyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostMonthlyByResourceTypeMinAggregate;

    @Field(() => CostMonthlyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostMonthlyByResourceTypeMaxAggregate;
}
