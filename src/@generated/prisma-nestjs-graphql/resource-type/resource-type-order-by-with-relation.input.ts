import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceCategoryOrderByWithRelationInput } from '../resource-category/resource-category-order-by-with-relation.input';
import { JobInfoOrderByRelationAggregateInput } from '../job-info/job-info-order-by-relation-aggregate.input';

@InputType()
export class ResourceTypeOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    label?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    categoryId?: keyof typeof SortOrder;

    @Field(() => ResourceCategoryOrderByWithRelationInput, {nullable:true})
    category?: ResourceCategoryOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByRelationAggregateInput, {nullable:true})
    jobInfo?: JobInfoOrderByRelationAggregateInput;
}
