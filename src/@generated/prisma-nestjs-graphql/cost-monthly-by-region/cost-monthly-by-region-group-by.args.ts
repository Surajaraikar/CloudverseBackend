import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereInput } from './cost-monthly-by-region-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionOrderByWithAggregationInput } from './cost-monthly-by-region-order-by-with-aggregation.input';
import { CostMonthlyByRegionScalarFieldEnum } from './cost-monthly-by-region-scalar-field.enum';
import { CostMonthlyByRegionScalarWhereWithAggregatesInput } from './cost-monthly-by-region-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByRegionCountAggregateInput } from './cost-monthly-by-region-count-aggregate.input';
import { CostMonthlyByRegionAvgAggregateInput } from './cost-monthly-by-region-avg-aggregate.input';
import { CostMonthlyByRegionSumAggregateInput } from './cost-monthly-by-region-sum-aggregate.input';
import { CostMonthlyByRegionMinAggregateInput } from './cost-monthly-by-region-min-aggregate.input';
import { CostMonthlyByRegionMaxAggregateInput } from './cost-monthly-by-region-max-aggregate.input';

@ArgsType()
export class CostMonthlyByRegionGroupByArgs {

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    @Type(() => CostMonthlyByRegionWhereInput)
    where?: CostMonthlyByRegionWhereInput;

    @Field(() => [CostMonthlyByRegionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByRegionOrderByWithAggregationInput>;

    @Field(() => [CostMonthlyByRegionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostMonthlyByRegionScalarFieldEnum>;

    @Field(() => CostMonthlyByRegionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostMonthlyByRegionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyByRegionCountAggregateInput, {nullable:true})
    _count?: CostMonthlyByRegionCountAggregateInput;

    @Field(() => CostMonthlyByRegionAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyByRegionAvgAggregateInput;

    @Field(() => CostMonthlyByRegionSumAggregateInput, {nullable:true})
    _sum?: CostMonthlyByRegionSumAggregateInput;

    @Field(() => CostMonthlyByRegionMinAggregateInput, {nullable:true})
    _min?: CostMonthlyByRegionMinAggregateInput;

    @Field(() => CostMonthlyByRegionMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyByRegionMaxAggregateInput;
}
