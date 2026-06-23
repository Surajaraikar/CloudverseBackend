import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { FloatWithAggregatesFilter } from '../prisma/float-with-aggregates-filter.input';
import { FloatNullableWithAggregatesFilter } from '../prisma/float-nullable-with-aggregates-filter.input';
import { EnumCurrencyUnitNullableWithAggregatesFilter } from '../prisma/enum-currency-unit-nullable-with-aggregates-filter.input';

@InputType()
export class CostDailyByResourceTypeScalarWhereWithAggregatesInput {

    @Field(() => [CostDailyByResourceTypeScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CostDailyByResourceTypeScalarWhereWithAggregatesInput>;

    @Field(() => [CostDailyByResourceTypeScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CostDailyByResourceTypeScalarWhereWithAggregatesInput>;

    @Field(() => [CostDailyByResourceTypeScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CostDailyByResourceTypeScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    resourceTypeName?: StringWithAggregatesFilter;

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
