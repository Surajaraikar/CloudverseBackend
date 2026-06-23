import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticalTypeEnum } from './statistical-type.enum';
import { NestedEnumStatisticalTypeEnumFilter } from './nested-enum-statistical-type-enum-filter.input';

@InputType()
export class EnumStatisticalTypeEnumFilter {

    @Field(() => StatisticalTypeEnum, {nullable:true})
    equals?: keyof typeof StatisticalTypeEnum;

    @Field(() => [StatisticalTypeEnum], {nullable:true})
    in?: Array<keyof typeof StatisticalTypeEnum>;

    @Field(() => [StatisticalTypeEnum], {nullable:true})
    notIn?: Array<keyof typeof StatisticalTypeEnum>;

    @Field(() => NestedEnumStatisticalTypeEnumFilter, {nullable:true})
    not?: NestedEnumStatisticalTypeEnumFilter;
}
