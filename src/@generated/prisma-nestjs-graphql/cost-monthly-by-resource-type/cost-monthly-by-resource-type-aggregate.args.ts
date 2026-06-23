import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereInput } from './cost-monthly-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeOrderByWithRelationInput } from './cost-monthly-by-resource-type-order-by-with-relation.input';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCountAggregateInput } from './cost-monthly-by-resource-type-count-aggregate.input';
import { CostMonthlyByResourceTypeAvgAggregateInput } from './cost-monthly-by-resource-type-avg-aggregate.input';
import { CostMonthlyByResourceTypeSumAggregateInput } from './cost-monthly-by-resource-type-sum-aggregate.input';
import { CostMonthlyByResourceTypeMinAggregateInput } from './cost-monthly-by-resource-type-min-aggregate.input';
import { CostMonthlyByResourceTypeMaxAggregateInput } from './cost-monthly-by-resource-type-max-aggregate.input';

@ArgsType()
export class CostMonthlyByResourceTypeAggregateArgs {

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereInput)
    where?: CostMonthlyByResourceTypeWhereInput;

    @Field(() => [CostMonthlyByResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByResourceTypeOrderByWithRelationInput>;

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyByResourceTypeCountAggregateInput, {nullable:true})
    _count?: CostMonthlyByResourceTypeCountAggregateInput;

    @Field(() => CostMonthlyByResourceTypeAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyByResourceTypeAvgAggregateInput;

    @Field(() => CostMonthlyByResourceTypeSumAggregateInput, {nullable:true})
    _sum?: CostMonthlyByResourceTypeSumAggregateInput;

    @Field(() => CostMonthlyByResourceTypeMinAggregateInput, {nullable:true})
    _min?: CostMonthlyByResourceTypeMinAggregateInput;

    @Field(() => CostMonthlyByResourceTypeMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyByResourceTypeMaxAggregateInput;
}
