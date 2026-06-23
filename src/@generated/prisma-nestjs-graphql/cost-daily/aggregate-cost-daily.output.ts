import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostDailyCountAggregate } from './cost-daily-count-aggregate.output';
import { CostDailyAvgAggregate } from './cost-daily-avg-aggregate.output';
import { CostDailySumAggregate } from './cost-daily-sum-aggregate.output';
import { CostDailyMinAggregate } from './cost-daily-min-aggregate.output';
import { CostDailyMaxAggregate } from './cost-daily-max-aggregate.output';

@ObjectType()
export class AggregateCostDaily {

    @Field(() => CostDailyCountAggregate, {nullable:true})
    _count?: CostDailyCountAggregate;

    @Field(() => CostDailyAvgAggregate, {nullable:true})
    _avg?: CostDailyAvgAggregate;

    @Field(() => CostDailySumAggregate, {nullable:true})
    _sum?: CostDailySumAggregate;

    @Field(() => CostDailyMinAggregate, {nullable:true})
    _min?: CostDailyMinAggregate;

    @Field(() => CostDailyMaxAggregate, {nullable:true})
    _max?: CostDailyMaxAggregate;
}
