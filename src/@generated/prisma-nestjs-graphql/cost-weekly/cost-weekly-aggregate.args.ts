import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyWhereInput } from './cost-weekly-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyOrderByWithRelationInput } from './cost-weekly-order-by-with-relation.input';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyCountAggregateInput } from './cost-weekly-count-aggregate.input';
import { CostWeeklyAvgAggregateInput } from './cost-weekly-avg-aggregate.input';
import { CostWeeklySumAggregateInput } from './cost-weekly-sum-aggregate.input';
import { CostWeeklyMinAggregateInput } from './cost-weekly-min-aggregate.input';
import { CostWeeklyMaxAggregateInput } from './cost-weekly-max-aggregate.input';

@ArgsType()
export class CostWeeklyAggregateArgs {

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    @Type(() => CostWeeklyWhereInput)
    where?: CostWeeklyWhereInput;

    @Field(() => [CostWeeklyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyOrderByWithRelationInput>;

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostWeeklyCountAggregateInput, {nullable:true})
    _count?: CostWeeklyCountAggregateInput;

    @Field(() => CostWeeklyAvgAggregateInput, {nullable:true})
    _avg?: CostWeeklyAvgAggregateInput;

    @Field(() => CostWeeklySumAggregateInput, {nullable:true})
    _sum?: CostWeeklySumAggregateInput;

    @Field(() => CostWeeklyMinAggregateInput, {nullable:true})
    _min?: CostWeeklyMinAggregateInput;

    @Field(() => CostWeeklyMaxAggregateInput, {nullable:true})
    _max?: CostWeeklyMaxAggregateInput;
}
