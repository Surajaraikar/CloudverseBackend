import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { ResourceDataOrderByWithRelationInput } from '../resource-data/resource-data-order-by-with-relation.input';
import { TagOrderByWithRelationInput } from '../tag/tag-order-by-with-relation.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceDataId?: keyof typeof SortOrder;

    @Field(() => ResourceDataOrderByWithRelationInput, {nullable:true})
    resourceData?: ResourceDataOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    tagId?: keyof typeof SortOrder;

    @Field(() => TagOrderByWithRelationInput, {nullable:true})
    tag?: TagOrderByWithRelationInput;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;
}
