import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumJobStatusWithAggregatesFilter } from '../prisma/enum-job-status-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class JobInfoScalarWhereWithAggregatesInput {

    @Field(() => [JobInfoScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<JobInfoScalarWhereWithAggregatesInput>;

    @Field(() => [JobInfoScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<JobInfoScalarWhereWithAggregatesInput>;

    @Field(() => [JobInfoScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<JobInfoScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    name?: StringNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    resourceTypeId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    integrationId?: IntWithAggregatesFilter;

    @Field(() => EnumJobStatusWithAggregatesFilter, {nullable:true})
    status?: EnumJobStatusWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isDeleted?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
