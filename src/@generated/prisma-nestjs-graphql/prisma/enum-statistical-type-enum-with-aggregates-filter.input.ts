import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticalTypeEnum } from './statistical-type.enum';
import { NestedEnumStatisticalTypeEnumWithAggregatesFilter } from './nested-enum-statistical-type-enum-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumStatisticalTypeEnumFilter } from './nested-enum-statistical-type-enum-filter.input';

@InputType()
export class EnumStatisticalTypeEnumWithAggregatesFilter {

    @Field(() => StatisticalTypeEnum, {nullable:true})
    equals?: keyof typeof StatisticalTypeEnum;

    @Field(() => [StatisticalTypeEnum], {nullable:true})
    in?: Array<keyof typeof StatisticalTypeEnum>;

    @Field(() => [StatisticalTypeEnum], {nullable:true})
    notIn?: Array<keyof typeof StatisticalTypeEnum>;

    @Field(() => NestedEnumStatisticalTypeEnumWithAggregatesFilter, {nullable:true})
    not?: NestedEnumStatisticalTypeEnumWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumStatisticalTypeEnumFilter, {nullable:true})
    _min?: NestedEnumStatisticalTypeEnumFilter;

    @Field(() => NestedEnumStatisticalTypeEnumFilter, {nullable:true})
    _max?: NestedEnumStatisticalTypeEnumFilter;
}
