import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { EnumStatisticalTypeEnumWithAggregatesFilter } from '../prisma/enum-statistical-type-enum-with-aggregates-filter.input';
import { EnumCloudProviderWithAggregatesFilter } from '../prisma/enum-cloud-provider-with-aggregates-filter.input';
import { FloatWithAggregatesFilter } from '../prisma/float-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class StatisticDailyScalarWhereWithAggregatesInput {

    @Field(() => [StatisticDailyScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<StatisticDailyScalarWhereWithAggregatesInput>;

    @Field(() => [StatisticDailyScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<StatisticDailyScalarWhereWithAggregatesInput>;

    @Field(() => [StatisticDailyScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<StatisticDailyScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    date?: DateTimeWithAggregatesFilter;

    @Field(() => EnumStatisticalTypeEnumWithAggregatesFilter, {nullable:true})
    type?: EnumStatisticalTypeEnumWithAggregatesFilter;

    @Field(() => EnumCloudProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumCloudProviderWithAggregatesFilter;

    @Field(() => FloatWithAggregatesFilter, {nullable:true})
    value?: FloatWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    unit?: StringNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    integrationId?: IntNullableWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isDeleted?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
