import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CurrencyUnit } from './currency-unit.enum';
import { NestedEnumCurrencyUnitNullableFilter } from './nested-enum-currency-unit-nullable-filter.input';

@InputType()
export class EnumCurrencyUnitNullableFilter {

    @Field(() => String, {nullable:true})
    equals?: string;

    @Field(() => [String], {nullable:true})
    in?: Array<string>;

    @Field(() => [String], {nullable:true})
    notIn?: Array<string>;

    @Field(() => NestedEnumCurrencyUnitNullableFilter, {nullable:true})
    not?: NestedEnumCurrencyUnitNullableFilter;
}
