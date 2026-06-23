import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { FloatFilter } from '../prisma/float-filter.input';
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input';
import { EnumCurrencyUnitNullableFilter } from '../prisma/enum-currency-unit-nullable-filter.input';

@InputType()
export class CostDailyByDepartmentScalarWhereInput {

    @Field(() => [CostDailyByDepartmentScalarWhereInput], {nullable:true})
    AND?: Array<CostDailyByDepartmentScalarWhereInput>;

    @Field(() => [CostDailyByDepartmentScalarWhereInput], {nullable:true})
    OR?: Array<CostDailyByDepartmentScalarWhereInput>;

    @Field(() => [CostDailyByDepartmentScalarWhereInput], {nullable:true})
    NOT?: Array<CostDailyByDepartmentScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    jobInfoId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    department?: StringFilter;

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
