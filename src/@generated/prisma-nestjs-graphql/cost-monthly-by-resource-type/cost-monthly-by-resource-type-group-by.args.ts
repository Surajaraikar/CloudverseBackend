import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereInput } from './cost-monthly-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeOrderByWithAggregationInput } from './cost-monthly-by-resource-type-order-by-with-aggregation.input';
import { CostMonthlyByResourceTypeScalarFieldEnum } from './cost-monthly-by-resource-type-scalar-field.enum';
import { CostMonthlyByResourceTypeScalarWhereWithAggregatesInput } from './cost-monthly-by-resource-type-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCountAggregateInput } from './cost-monthly-by-resource-type-count-aggregate.input';
import { CostMonthlyByResourceTypeAvgAggregateInput } from './cost-monthly-by-resource-type-avg-aggregate.input';
import { CostMonthlyByResourceTypeSumAggregateInput } from './cost-monthly-by-resource-type-sum-aggregate.input';
import { CostMonthlyByResourceTypeMinAggregateInput } from './cost-monthly-by-resource-type-min-aggregate.input';
import { CostMonthlyByResourceTypeMaxAggregateInput } from './cost-monthly-by-resource-type-max-aggregate.input';

@ArgsType()
export class CostMonthlyByResourceTypeGroupByArgs {

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereInput)
    where?: CostMonthlyByResourceTypeWhereInput;

    @Field(() => [CostMonthlyByResourceTypeOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByResourceTypeOrderByWithAggregationInput>;

    @Field(() => [CostMonthlyByResourceTypeScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostMonthlyByResourceTypeScalarFieldEnum>;

    @Field(() => CostMonthlyByResourceTypeScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostMonthlyByResourceTypeScalarWhereWithAggregatesInput;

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
