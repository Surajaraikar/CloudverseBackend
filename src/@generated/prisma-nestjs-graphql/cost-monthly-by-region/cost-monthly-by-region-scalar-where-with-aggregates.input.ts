import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { FloatWithAggregatesFilter } from '../prisma/float-with-aggregates-filter.input';
import { FloatNullableWithAggregatesFilter } from '../prisma/float-nullable-with-aggregates-filter.input';
import { EnumCurrencyUnitNullableWithAggregatesFilter } from '../prisma/enum-currency-unit-nullable-with-aggregates-filter.input';

@InputType()
export class CostMonthlyByRegionScalarWhereWithAggregatesInput {

    @Field(() => [CostMonthlyByRegionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CostMonthlyByRegionScalarWhereWithAggregatesInput>;

    @Field(() => [CostMonthlyByRegionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CostMonthlyByRegionScalarWhereWithAggregatesInput>;

    @Field(() => [CostMonthlyByRegionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CostMonthlyByRegionScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    regionName?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    date?: DateTimeWithAggregatesFilter;

    @Field(() => FloatWithAggregatesFilter, {nullable:true})
    amount?: FloatWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    amountInUsd?: FloatNullableWithAggregatesFilter;

    @Field(() => EnumCurrencyUnitNullableWithAggregatesFilter, {nullable:true})
    currencyUnit?: EnumCurrencyUnitNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
