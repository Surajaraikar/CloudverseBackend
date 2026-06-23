import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { ResourceCategoryRelationFilter } from '../resource-category/resource-category-relation-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { JobInfoListRelationFilter } from '../job-info/job-info-list-relation-filter.input';

@InputType()
export class ResourceTypeWhereInput {

    @Field(() => [ResourceTypeWhereInput], {nullable:true})
    AND?: Array<ResourceTypeWhereInput>;

    @Field(() => [ResourceTypeWhereInput], {nullable:true})
    OR?: Array<ResourceTypeWhereInput>;

    @Field(() => [ResourceTypeWhereInput], {nullable:true})
    NOT?: Array<ResourceTypeWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    label?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    categoryId?: IntFilter;

    @Field(() => ResourceCategoryRelationFilter, {nullable:true})
    category?: ResourceCategoryRelationFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => JobInfoListRelationFilter, {nullable:true})
    jobInfo?: JobInfoListRelationFilter;
}
