import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { FloatWithAggregatesFilter } from '../prisma/float-with-aggregates-filter.input';
import { FloatNullableWithAggregatesFilter } from '../prisma/float-nullable-with-aggregates-filter.input';
import { EnumCurrencyUnitNullableWithAggregatesFilter } from '../prisma/enum-currency-unit-nullable-with-aggregates-filter.input';

@InputType()
export class CostWeeklyScalarWhereWithAggregatesInput {

    @Field(() => [CostWeeklyScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CostWeeklyScalarWhereWithAggregatesInput>;

    @Field(() => [CostWeeklyScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CostWeeklyScalarWhereWithAggregatesInput>;

    @Field(() => [CostWeeklyScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CostWeeklyScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    cloudId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    weekOfYear?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    year?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    startDate?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    endDate?: DateTimeWithAggregatesFilter;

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
