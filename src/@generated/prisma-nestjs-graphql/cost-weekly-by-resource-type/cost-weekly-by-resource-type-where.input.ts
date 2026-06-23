import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JobInfoRelationFilter } from '../job-info/job-info-relation-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { FloatFilter } from '../prisma/float-filter.input';
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input';
import { EnumCurrencyUnitNullableFilter } from '../prisma/enum-currency-unit-nullable-filter.input';

@InputType()
export class CostWeeklyByResourceTypeWhereInput {

    @Field(() => [CostWeeklyByResourceTypeWhereInput], {nullable:true})
    AND?: Array<CostWeeklyByResourceTypeWhereInput>;

    @Field(() => [CostWeeklyByResourceTypeWhereInput], {nullable:true})
    OR?: Array<CostWeeklyByResourceTypeWhereInput>;

    @Field(() => [CostWeeklyByResourceTypeWhereInput], {nullable:true})
    NOT?: Array<CostWeeklyByResourceTypeWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    resourceTypeName?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    jobInfoId?: IntFilter;

    @Field(() => JobInfoRelationFilter, {nullable:true})
    jobInfo?: JobInfoRelationFilter;

    @Field(() => IntFilter, {nullable:true})
    weekOfYear?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    year?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    startDate?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    endDate?: DateTimeFilter;

    @Field(() => FloatFilter, {nullable:true})
    amount?: FloatFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    amountInUsd?: FloatNullableFilter;

    @Field(() => EnumCurrencyUnitNullableFilter, {nullable:true})
    currencyUnit?: EnumCurrencyUnitNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
