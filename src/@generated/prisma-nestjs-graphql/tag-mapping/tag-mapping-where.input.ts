import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { ResourceDataRelationFilter } from '../resource-data/resource-data-relation-filter.input';
import { TagRelationFilter } from '../tag/tag-relation-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingWhereInput {

    @Field(() => [TagMappingWhereInput], {nullable:true})
    AND?: Array<TagMappingWhereInput>;

    @Field(() => [TagMappingWhereInput], {nullable:true})
    OR?: Array<TagMappingWhereInput>;

    @Field(() => [TagMappingWhereInput], {nullable:true})
    NOT?: Array<TagMappingWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    resourceDataId?: IntFilter;

    @Field(() => ResourceDataRelationFilter, {nullable:true})
    resourceData?: ResourceDataRelationFilter;

    @Field(() => IntFilter, {nullable:true})
    tagId?: IntFilter;

    @Field(() => TagRelationFilter, {nullable:true})
    tag?: TagRelationFilter;

    @HideField()
    createdAt?: DateTimeFilter;

    @HideField()
    updatedAt?: DateTimeFilter;
}
