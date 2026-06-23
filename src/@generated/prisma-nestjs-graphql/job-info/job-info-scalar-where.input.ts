import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumJobStatusFilter } from '../prisma/enum-job-status-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class JobInfoScalarWhereInput {

    @Field(() => [JobInfoScalarWhereInput], {nullable:true})
    AND?: Array<JobInfoScalarWhereInput>;

    @Field(() => [JobInfoScalarWhereInput], {nullable:true})
    OR?: Array<JobInfoScalarWhereInput>;

    @Field(() => [JobInfoScalarWhereInput], {nullable:true})
    NOT?: Array<JobInfoScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    name?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    resourceTypeId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    integrationId?: IntFilter;

    @Field(() => EnumJobStatusFilter, {nullable:true})
    status?: EnumJobStatusFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
