import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { TagCountOrderByAggregateInput } from './tag-count-order-by-aggregate.input';
import { TagAvgOrderByAggregateInput } from './tag-avg-order-by-aggregate.input';
import { TagMaxOrderByAggregateInput } from './tag-max-order-by-aggregate.input';
import { TagMinOrderByAggregateInput } from './tag-min-order-by-aggregate.input';
import { TagSumOrderByAggregateInput } from './tag-sum-order-by-aggregate.input';

@InputType()
export class TagOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    orgId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    key?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    value?: keyof typeof SortOrder;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @Field(() => TagCountOrderByAggregateInput, {nullable:true})
    _count?: TagCountOrderByAggregateInput;

    @Field(() => TagAvgOrderByAggregateInput, {nullable:true})
    _avg?: TagAvgOrderByAggregateInput;

    @Field(() => TagMaxOrderByAggregateInput, {nullable:true})
    _max?: TagMaxOrderByAggregateInput;

    @Field(() => TagMinOrderByAggregateInput, {nullable:true})
    _min?: TagMinOrderByAggregateInput;

    @Field(() => TagSumOrderByAggregateInput, {nullable:true})
    _sum?: TagSumOrderByAggregateInput;
}
