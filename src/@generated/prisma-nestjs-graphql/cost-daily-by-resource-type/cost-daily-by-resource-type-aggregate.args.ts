import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereInput } from './cost-daily-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeOrderByWithRelationInput } from './cost-daily-by-resource-type-order-by-with-relation.input';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByResourceTypeCountAggregateInput } from './cost-daily-by-resource-type-count-aggregate.input';
import { CostDailyByResourceTypeAvgAggregateInput } from './cost-daily-by-resource-type-avg-aggregate.input';
import { CostDailyByResourceTypeSumAggregateInput } from './cost-daily-by-resource-type-sum-aggregate.input';
import { CostDailyByResourceTypeMinAggregateInput } from './cost-daily-by-resource-type-min-aggregate.input';
import { CostDailyByResourceTypeMaxAggregateInput } from './cost-daily-by-resource-type-max-aggregate.input';

@ArgsType()
export class CostDailyByResourceTypeAggregateArgs {

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereInput)
    where?: CostDailyByResourceTypeWhereInput;

    @Field(() => [CostDailyByResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByResourceTypeOrderByWithRelationInput>;

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostDailyByResourceTypeCountAggregateInput, {nullable:true})
    _count?: CostDailyByResourceTypeCountAggregateInput;

    @Field(() => CostDailyByResourceTypeAvgAggregateInput, {nullable:true})
    _avg?: CostDailyByResourceTypeAvgAggregateInput;

    @Field(() => CostDailyByResourceTypeSumAggregateInput, {nullable:true})
    _sum?: CostDailyByResourceTypeSumAggregateInput;

    @Field(() => CostDailyByResourceTypeMinAggregateInput, {nullable:true})
    _min?: CostDailyByResourceTypeMinAggregateInput;

    @Field(() => CostDailyByResourceTypeMaxAggregateInput, {nullable:true})
    _max?: CostDailyByResourceTypeMaxAggregateInput;
}
