import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereInput } from './cost-daily-by-region-where.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionOrderByWithRelationInput } from './cost-daily-by-region-order-by-with-relation.input';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByRegionCountAggregateInput } from './cost-daily-by-region-count-aggregate.input';
import { CostDailyByRegionAvgAggregateInput } from './cost-daily-by-region-avg-aggregate.input';
import { CostDailyByRegionSumAggregateInput } from './cost-daily-by-region-sum-aggregate.input';
import { CostDailyByRegionMinAggregateInput } from './cost-daily-by-region-min-aggregate.input';
import { CostDailyByRegionMaxAggregateInput } from './cost-daily-by-region-max-aggregate.input';

@ArgsType()
export class CostDailyByRegionAggregateArgs {

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    @Type(() => CostDailyByRegionWhereInput)
    where?: CostDailyByRegionWhereInput;

    @Field(() => [CostDailyByRegionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByRegionOrderByWithRelationInput>;

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByRegionWhereUniqueInput;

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
