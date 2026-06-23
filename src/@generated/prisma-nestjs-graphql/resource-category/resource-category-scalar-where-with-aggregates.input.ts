import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumResourceCategoryTypeWithAggregatesFilter } from '../prisma/enum-resource-category-type-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class ResourceCategoryScalarWhereWithAggregatesInput {

    @Field(() => [ResourceCategoryScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<ResourceCategoryScalarWhereWithAggregatesInput>;

    @Field(() => [ResourceCategoryScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<ResourceCategoryScalarWhereWithAggregatesInput>;

    @Field(() => [ResourceCategoryScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<ResourceCategoryScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    label?: StringNullableWithAggregatesFilter;

    @Field(() => EnumResourceCategoryTypeWithAggregatesFilter, {nullable:true})
    type?: EnumResourceCategoryTypeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
