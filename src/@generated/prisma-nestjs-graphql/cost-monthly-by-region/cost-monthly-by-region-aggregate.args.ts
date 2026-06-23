import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereInput } from './cost-monthly-by-region-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionOrderByWithRelationInput } from './cost-monthly-by-region-order-by-with-relation.input';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByRegionCountAggregateInput } from './cost-monthly-by-region-count-aggregate.input';
import { CostMonthlyByRegionAvgAggregateInput } from './cost-monthly-by-region-avg-aggregate.input';
import { CostMonthlyByRegionSumAggregateInput } from './cost-monthly-by-region-sum-aggregate.input';
import { CostMonthlyByRegionMinAggregateInput } from './cost-monthly-by-region-min-aggregate.input';
import { CostMonthlyByRegionMaxAggregateInput } from './cost-monthly-by-region-max-aggregate.input';

@ArgsType()
export class CostMonthlyByRegionAggregateArgs {

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    @Type(() => CostMonthlyByRegionWhereInput)
    where?: CostMonthlyByRegionWhereInput;

    @Field(() => [CostMonthlyByRegionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByRegionOrderByWithRelationInput>;

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByRegionWhereUniqueInput;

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
