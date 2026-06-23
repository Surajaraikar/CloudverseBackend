import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class ResourceTypeScalarWhereInput {

    @Field(() => [ResourceTypeScalarWhereInput], {nullable:true})
    AND?: Array<ResourceTypeScalarWhereInput>;

    @Field(() => [ResourceTypeScalarWhereInput], {nullable:true})
    OR?: Array<ResourceTypeScalarWhereInput>;

    @Field(() => [ResourceTypeScalarWhereInput], {nullable:true})
    NOT?: Array<ResourceTypeScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    label?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    categoryId?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
