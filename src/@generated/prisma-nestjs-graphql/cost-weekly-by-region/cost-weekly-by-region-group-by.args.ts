import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereInput } from './cost-weekly-by-region-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionOrderByWithAggregationInput } from './cost-weekly-by-region-order-by-with-aggregation.input';
import { CostWeeklyByRegionScalarFieldEnum } from './cost-weekly-by-region-scalar-field.enum';
import { CostWeeklyByRegionScalarWhereWithAggregatesInput } from './cost-weekly-by-region-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByRegionCountAggregateInput } from './cost-weekly-by-region-count-aggregate.input';
import { CostWeeklyByRegionAvgAggregateInput } from './cost-weekly-by-region-avg-aggregate.input';
import { CostWeeklyByRegionSumAggregateInput } from './cost-weekly-by-region-sum-aggregate.input';
import { CostWeeklyByRegionMinAggregateInput } from './cost-weekly-by-region-min-aggregate.input';
import { CostWeeklyByRegionMaxAggregateInput } from './cost-weekly-by-region-max-aggregate.input';

@ArgsType()
export class CostWeeklyByRegionGroupByArgs {

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    @Type(() => CostWeeklyByRegionWhereInput)
    where?: CostWeeklyByRegionWhereInput;

    @Field(() => [CostWeeklyByRegionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByRegionOrderByWithAggregationInput>;

    @Field(() => [CostWeeklyByRegionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostWeeklyByRegionScalarFieldEnum>;

    @Field(() => CostWeeklyByRegionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostWeeklyByRegionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostWeeklyByRegionCountAggregateInput, {nullable:true})
    _count?: CostWeeklyByRegionCountAggregateInput;

    @Field(() => CostWeeklyByRegionAvgAggregateInput, {nullable:true})
    _avg?: CostWeeklyByRegionAvgAggregateInput;

    @Field(() => CostWeeklyByRegionSumAggregateInput, {nullable:true})
    _sum?: CostWeeklyByRegionSumAggregateInput;

    @Field(() => CostWeeklyByRegionMinAggregateInput, {nullable:true})
    _min?: CostWeeklyByRegionMinAggregateInput;

    @Field(() => CostWeeklyByRegionMaxAggregateInput, {nullable:true})
    _max?: CostWeeklyByRegionMaxAggregateInput;
}
