import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CurrencyUnit } from './currency-unit.enum';
import { NestedEnumCurrencyUnitNullableWithAggregatesFilter } from './nested-enum-currency-unit-nullable-with-aggregates-filter.input';
import { NestedIntNullableFilter } from './nested-int-nullable-filter.input';
import { NestedEnumCurrencyUnitNullableFilter } from './nested-enum-currency-unit-nullable-filter.input';

@InputType()
export class EnumCurrencyUnitNullableWithAggregatesFilter {

    @Field(() => String, {nullable:true})
    equals?: string;

    @Field(() => [String], {nullable:true})
    in?: Array<string>;

    @Field(() => [String], {nullable:true})
    notIn?: Array<string>;

    @Field(() => NestedEnumCurrencyUnitNullableWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCurrencyUnitNullableWithAggregatesFilter;

    @Field(() => NestedIntNullableFilter, {nullable:true})
    _count?: NestedIntNullableFilter;

    @Field(() => NestedEnumCurrencyUnitNullableFilter, {nullable:true})
    _min?: NestedEnumCurrencyUnitNullableFilter;

    @Field(() => NestedEnumCurrencyUnitNullableFilter, {nullable:true})
    _max?: NestedEnumCurrencyUnitNullableFilter;
}
