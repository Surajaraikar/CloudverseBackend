import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereInput } from './resource-category-where.input';
import { Type } from 'class-transformer';
import { ResourceCategoryOrderByWithRelationInput } from './resource-category-order-by-with-relation.input';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceCategoryCountAggregateInput } from './resource-category-count-aggregate.input';
import { ResourceCategoryAvgAggregateInput } from './resource-category-avg-aggregate.input';
import { ResourceCategorySumAggregateInput } from './resource-category-sum-aggregate.input';
import { ResourceCategoryMinAggregateInput } from './resource-category-min-aggregate.input';
import { ResourceCategoryMaxAggregateInput } from './resource-category-max-aggregate.input';

@ArgsType()
export class ResourceCategoryAggregateArgs {

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    @Type(() => ResourceCategoryWhereInput)
    where?: ResourceCategoryWhereInput;

    @Field(() => [ResourceCategoryOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceCategoryOrderByWithRelationInput>;

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:true})
    cursor?: ResourceCategoryWhereUniqueInput;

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
