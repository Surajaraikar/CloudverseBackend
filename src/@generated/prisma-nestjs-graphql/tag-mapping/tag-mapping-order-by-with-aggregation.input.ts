import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { TagMappingCountOrderByAggregateInput } from './tag-mapping-count-order-by-aggregate.input';
import { TagMappingAvgOrderByAggregateInput } from './tag-mapping-avg-order-by-aggregate.input';
import { TagMappingMaxOrderByAggregateInput } from './tag-mapping-max-order-by-aggregate.input';
import { TagMappingMinOrderByAggregateInput } from './tag-mapping-min-order-by-aggregate.input';
import { TagMappingSumOrderByAggregateInput } from './tag-mapping-sum-order-by-aggregate.input';

@InputType()
export class TagMappingOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceDataId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tagId?: keyof typeof SortOrder;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @Field(() => TagMappingCountOrderByAggregateInput, {nullable:true})
    _count?: TagMappingCountOrderByAggregateInput;

    @Field(() => TagMappingAvgOrderByAggregateInput, {nullable:true})
    _avg?: TagMappingAvgOrderByAggregateInput;

    @Field(() => TagMappingMaxOrderByAggregateInput, {nullable:true})
    _max?: TagMappingMaxOrderByAggregateInput;

    @Field(() => TagMappingMinOrderByAggregateInput, {nullable:true})
    _min?: TagMappingMinOrderByAggregateInput;

    @Field(() => TagMappingSumOrderByAggregateInput, {nullable:true})
    _sum?: TagMappingSumOrderByAggregateInput;
}
