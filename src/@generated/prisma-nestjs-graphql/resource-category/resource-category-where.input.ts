import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumResourceCategoryTypeFilter } from '../prisma/enum-resource-category-type-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { ResourceTypeListRelationFilter } from '../resource-type/resource-type-list-relation-filter.input';

@InputType()
export class ResourceCategoryWhereInput {

    @Field(() => [ResourceCategoryWhereInput], {nullable:true})
    AND?: Array<ResourceCategoryWhereInput>;

    @Field(() => [ResourceCategoryWhereInput], {nullable:true})
    OR?: Array<ResourceCategoryWhereInput>;

    @Field(() => [ResourceCategoryWhereInput], {nullable:true})
    NOT?: Array<ResourceCategoryWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    label?: StringNullableFilter;

    @Field(() => EnumResourceCategoryTypeFilter, {nullable:true})
    type?: EnumResourceCategoryTypeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => ResourceTypeListRelationFilter, {nullable:true})
    resourceTypes?: ResourceTypeListRelationFilter;
}
