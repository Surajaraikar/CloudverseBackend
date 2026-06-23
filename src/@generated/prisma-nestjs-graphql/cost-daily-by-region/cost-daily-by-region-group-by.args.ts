import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereInput } from './cost-daily-by-region-where.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionOrderByWithAggregationInput } from './cost-daily-by-region-order-by-with-aggregation.input';
import { CostDailyByRegionScalarFieldEnum } from './cost-daily-by-region-scalar-field.enum';
import { CostDailyByRegionScalarWhereWithAggregatesInput } from './cost-daily-by-region-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByRegionCountAggregateInput } from './cost-daily-by-region-count-aggregate.input';
import { CostDailyByRegionAvgAggregateInput } from './cost-daily-by-region-avg-aggregate.input';
import { CostDailyByRegionSumAggregateInput } from './cost-daily-by-region-sum-aggregate.input';
import { CostDailyByRegionMinAggregateInput } from './cost-daily-by-region-min-aggregate.input';
import { CostDailyByRegionMaxAggregateInput } from './cost-daily-by-region-max-aggregate.input';

@ArgsType()
export class CostDailyByRegionGroupByArgs {

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    @Type(() => CostDailyByRegionWhereInput)
    where?: CostDailyByRegionWhereInput;

    @Field(() => [CostDailyByRegionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostDailyByRegionOrderByWithAggregationInput>;

    @Field(() => [CostDailyByRegionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostDailyByRegionScalarFieldEnum>;

    @Field(() => CostDailyByRegionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostDailyByRegionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostDailyByRegionCountAggregateInput, {nullable:true})
    _count?: CostDailyByRegionCountAggregateInput;

    @Field(() => CostDailyByRegionAvgAggregateInput, {nullable:true})
    _avg?: CostDailyByRegionAvgAggregateInput;

    @Field(() => CostDailyByRegionSumAggregateInput, {nullable:true})
    _sum?: CostDailyByRegionSumAggregateInput;

    @Field(() => CostDailyByRegionMinAggregateInput, {nullable:true})
    _min?: CostDailyByRegionMinAggregateInput;

    @Field(() => CostDailyByRegionMaxAggregateInput, {nullable:true})
    _max?: CostDailyByRegionMaxAggregateInput;
}
