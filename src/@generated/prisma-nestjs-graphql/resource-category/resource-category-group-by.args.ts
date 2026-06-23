import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereInput } from './resource-category-where.input';
import { Type } from 'class-transformer';
import { ResourceCategoryOrderByWithAggregationInput } from './resource-category-order-by-with-aggregation.input';
import { ResourceCategoryScalarFieldEnum } from './resource-category-scalar-field.enum';
import { ResourceCategoryScalarWhereWithAggregatesInput } from './resource-category-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceCategoryCountAggregateInput } from './resource-category-count-aggregate.input';
import { ResourceCategoryAvgAggregateInput } from './resource-category-avg-aggregate.input';
import { ResourceCategorySumAggregateInput } from './resource-category-sum-aggregate.input';
import { ResourceCategoryMinAggregateInput } from './resource-category-min-aggregate.input';
import { ResourceCategoryMaxAggregateInput } from './resource-category-max-aggregate.input';

@ArgsType()
export class ResourceCategoryGroupByArgs {

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    @Type(() => ResourceCategoryWhereInput)
    where?: ResourceCategoryWhereInput;

    @Field(() => [ResourceCategoryOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceCategoryOrderByWithAggregationInput>;

    @Field(() => [ResourceCategoryScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceCategoryScalarFieldEnum>;

    @Field(() => ResourceCategoryScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceCategoryScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceCategoryCountAggregateInput, {nullable:true})
    _count?: ResourceCategoryCountAggregateInput;

    @Field(() => ResourceCategoryAvgAggregateInput, {nullable:true})
    _avg?: ResourceCategoryAvgAggregateInput;

    @Field(() => ResourceCategorySumAggregateInput, {nullable:true})
    _sum?: ResourceCategorySumAggregateInput;

    @Field(() => ResourceCategoryMinAggregateInput, {nullable:true})
    _min?: ResourceCategoryMinAggregateInput;

    @Field(() => ResourceCategoryMaxAggregateInput, {nullable:true})
    _max?: ResourceCategoryMaxAggregateInput;
}
