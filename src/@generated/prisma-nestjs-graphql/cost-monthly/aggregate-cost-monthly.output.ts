import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyCountAggregate } from './cost-monthly-count-aggregate.output';
import { CostMonthlyAvgAggregate } from './cost-monthly-avg-aggregate.output';
import { CostMonthlySumAggregate } from './cost-monthly-sum-aggregate.output';
import { CostMonthlyMinAggregate } from './cost-monthly-min-aggregate.output';
import { CostMonthlyMaxAggregate } from './cost-monthly-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthly {

    @Field(() => CostMonthlyCountAggregate, {nullable:true})
    _count?: CostMonthlyCountAggregate;

    @Field(() => CostMonthlyAvgAggregate, {nullable:true})
    _avg?: CostMonthlyAvgAggregate;

    @Field(() => CostMonthlySumAggregate, {nullable:true})
    _sum?: CostMonthlySumAggregate;

    @Field(() => CostMonthlyMinAggregate, {nullable:true})
    _min?: CostMonthlyMinAggregate;

    @Field(() => CostMonthlyMaxAggregate, {nullable:true})
    _max?: CostMonthlyMaxAggregate;
}
