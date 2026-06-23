import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyWhereInput } from './cost-monthly-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyOrderByWithRelationInput } from './cost-monthly-order-by-with-relation.input';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyCountAggregateInput } from './cost-monthly-count-aggregate.input';
import { CostMonthlyAvgAggregateInput } from './cost-monthly-avg-aggregate.input';
import { CostMonthlySumAggregateInput } from './cost-monthly-sum-aggregate.input';
import { CostMonthlyMinAggregateInput } from './cost-monthly-min-aggregate.input';
import { CostMonthlyMaxAggregateInput } from './cost-monthly-max-aggregate.input';

@ArgsType()
export class CostMonthlyAggregateArgs {

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    @Type(() => CostMonthlyWhereInput)
    where?: CostMonthlyWhereInput;

    @Field(() => [CostMonthlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyOrderByWithRelationInput>;

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyCountAggregateInput, {nullable:true})
    _count?: CostMonthlyCountAggregateInput;

    @Field(() => CostMonthlyAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyAvgAggregateInput;

    @Field(() => CostMonthlySumAggregateInput, {nullable:true})
    _sum?: CostMonthlySumAggregateInput;

    @Field(() => CostMonthlyMinAggregateInput, {nullable:true})
    _min?: CostMonthlyMinAggregateInput;

    @Field(() => CostMonthlyMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyMaxAggregateInput;
}
