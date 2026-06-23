import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyWhereInput } from './cost-daily-where.input';
import { Type } from 'class-transformer';
import { CostDailyOrderByWithAggregationInput } from './cost-daily-order-by-with-aggregation.input';
import { CostDailyScalarFieldEnum } from './cost-daily-scalar-field.enum';
import { CostDailyScalarWhereWithAggregatesInput } from './cost-daily-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostDailyCountAggregateInput } from './cost-daily-count-aggregate.input';
import { CostDailyAvgAggregateInput } from './cost-daily-avg-aggregate.input';
import { CostDailySumAggregateInput } from './cost-daily-sum-aggregate.input';
import { CostDailyMinAggregateInput } from './cost-daily-min-aggregate.input';
import { CostDailyMaxAggregateInput } from './cost-daily-max-aggregate.input';

@ArgsType()
export class CostDailyGroupByArgs {

    @Field(() => CostDailyWhereInput, {nullable:true})
    @Type(() => CostDailyWhereInput)
    where?: CostDailyWhereInput;

    @Field(() => [CostDailyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostDailyOrderByWithAggregationInput>;

    @Field(() => [CostDailyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostDailyScalarFieldEnum>;

    @Field(() => CostDailyScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostDailyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostDailyCountAggregateInput, {nullable:true})
    _count?: CostDailyCountAggregateInput;

    @Field(() => CostDailyAvgAggregateInput, {nullable:true})
    _avg?: CostDailyAvgAggregateInput;

    @Field(() => CostDailySumAggregateInput, {nullable:true})
    _sum?: CostDailySumAggregateInput;

    @Field(() => CostDailyMinAggregateInput, {nullable:true})
    _min?: CostDailyMinAggregateInput;

    @Field(() => CostDailyMaxAggregateInput, {nullable:true})
    _max?: CostDailyMaxAggregateInput;
}
