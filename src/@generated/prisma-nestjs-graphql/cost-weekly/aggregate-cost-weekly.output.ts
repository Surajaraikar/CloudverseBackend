import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostWeeklyCountAggregate } from './cost-weekly-count-aggregate.output';
import { CostWeeklyAvgAggregate } from './cost-weekly-avg-aggregate.output';
import { CostWeeklySumAggregate } from './cost-weekly-sum-aggregate.output';
import { CostWeeklyMinAggregate } from './cost-weekly-min-aggregate.output';
import { CostWeeklyMaxAggregate } from './cost-weekly-max-aggregate.output';

@ObjectType()
export class AggregateCostWeekly {

    @Field(() => CostWeeklyCountAggregate, {nullable:true})
    _count?: CostWeeklyCountAggregate;

    @Field(() => CostWeeklyAvgAggregate, {nullable:true})
    _avg?: CostWeeklyAvgAggregate;

    @Field(() => CostWeeklySumAggregate, {nullable:true})
    _sum?: CostWeeklySumAggregate;

    @Field(() => CostWeeklyMinAggregate, {nullable:true})
    _min?: CostWeeklyMinAggregate;

    @Field(() => CostWeeklyMaxAggregate, {nullable:true})
    _max?: CostWeeklyMaxAggregate;
}
