import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereInput } from './cost-weekly-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeOrderByWithAggregationInput } from './cost-weekly-by-resource-type-order-by-with-aggregation.input';
import { CostWeeklyByResourceTypeScalarFieldEnum } from './cost-weekly-by-resource-type-scalar-field.enum';
import { CostWeeklyByResourceTypeScalarWhereWithAggregatesInput } from './cost-weekly-by-resource-type-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCountAggregateInput } from './cost-weekly-by-resource-type-count-aggregate.input';
import { CostWeeklyByResourceTypeAvgAggregateInput } from './cost-weekly-by-resource-type-avg-aggregate.input';
import { CostWeeklyByResourceTypeSumAggregateInput } from './cost-weekly-by-resource-type-sum-aggregate.input';
import { CostWeeklyByResourceTypeMinAggregateInput } from './cost-weekly-by-resource-type-min-aggregate.input';
import { CostWeeklyByResourceTypeMaxAggregateInput } from './cost-weekly-by-resource-type-max-aggregate.input';

@ArgsType()
export class CostWeeklyByResourceTypeGroupByArgs {

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereInput)
    where?: CostWeeklyByResourceTypeWhereInput;

    @Field(() => [CostWeeklyByResourceTypeOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByResourceTypeOrderByWithAggregationInput>;

    @Field(() => [CostWeeklyByResourceTypeScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostWeeklyByResourceTypeScalarFieldEnum>;

    @Field(() => CostWeeklyByResourceTypeScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostWeeklyByResourceTypeScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostWeeklyByResourceTypeCountAggregateInput, {nullable:true})
    _count?: CostWeeklyByResourceTypeCountAggregateInput;

    @Field(() => CostWeeklyByResourceTypeAvgAggregateInput, {nullable:true})
    _avg?: CostWeeklyByResourceTypeAvgAggregateInput;

    @Field(() => CostWeeklyByResourceTypeSumAggregateInput, {nullable:true})
    _sum?: CostWeeklyByResourceTypeSumAggregateInput;

    @Field(() => CostWeeklyByResourceTypeMinAggregateInput, {nullable:true})
    _min?: CostWeeklyByResourceTypeMinAggregateInput;

    @Field(() => CostWeeklyByResourceTypeMaxAggregateInput, {nullable:true})
    _max?: CostWeeklyByResourceTypeMaxAggregateInput;
}
