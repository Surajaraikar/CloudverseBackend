import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { EnumResourceDataStateFilter } from '../prisma/enum-resource-data-state-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input';

@InputType()
export class ResourceDataScalarWhereInput {

    @Field(() => [ResourceDataScalarWhereInput], {nullable:true})
    AND?: Array<ResourceDataScalarWhereInput>;

    @Field(() => [ResourceDataScalarWhereInput], {nullable:true})
    OR?: Array<ResourceDataScalarWhereInput>;

    @Field(() => [ResourceDataScalarWhereInput], {nullable:true})
    NOT?: Array<ResourceDataScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    cloudId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    name?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    jobInfoId?: IntFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    variant?: JsonNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => EnumResourceDataStateFilter, {nullable:true})
    resourceState?: EnumResourceDataStateFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    resourceCreatedTime?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    regionId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    zoneId?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdBy?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    updatedBy?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    accruedCost?: FloatNullableFilter;
}
