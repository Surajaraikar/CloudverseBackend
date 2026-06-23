import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingWhereInput } from './tag-mapping-where.input';
import { Type } from 'class-transformer';
import { TagMappingOrderByWithAggregationInput } from './tag-mapping-order-by-with-aggregation.input';
import { TagMappingScalarFieldEnum } from './tag-mapping-scalar-field.enum';
import { TagMappingScalarWhereWithAggregatesInput } from './tag-mapping-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { TagMappingCountAggregateInput } from './tag-mapping-count-aggregate.input';
import { TagMappingAvgAggregateInput } from './tag-mapping-avg-aggregate.input';
import { TagMappingSumAggregateInput } from './tag-mapping-sum-aggregate.input';
import { TagMappingMinAggregateInput } from './tag-mapping-min-aggregate.input';
import { TagMappingMaxAggregateInput } from './tag-mapping-max-aggregate.input';

@ArgsType()
export class TagMappingGroupByArgs {

    @Field(() => TagMappingWhereInput, {nullable:true})
    @Type(() => TagMappingWhereInput)
    where?: TagMappingWhereInput;

    @Field(() => [TagMappingOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<TagMappingOrderByWithAggregationInput>;

    @Field(() => [TagMappingScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof TagMappingScalarFieldEnum>;

    @Field(() => TagMappingScalarWhereWithAggregatesInput, {nullable:true})
    having?: TagMappingScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => TagMappingCountAggregateInput, {nullable:true})
    _count?: TagMappingCountAggregateInput;

    @Field(() => TagMappingAvgAggregateInput, {nullable:true})
    _avg?: TagMappingAvgAggregateInput;

    @Field(() => TagMappingSumAggregateInput, {nullable:true})
    _sum?: TagMappingSumAggregateInput;

    @Field(() => TagMappingMinAggregateInput, {nullable:true})
    _min?: TagMappingMinAggregateInput;

    @Field(() => TagMappingMaxAggregateInput, {nullable:true})
    _max?: TagMappingMaxAggregateInput;
}
