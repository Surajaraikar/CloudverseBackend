import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from './performance-metrics-type.enum';
import { NestedEnumPerformanceMetricsTypeEnumWithAggregatesFilter } from './nested-enum-performance-metrics-type-enum-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumPerformanceMetricsTypeEnumFilter } from './nested-enum-performance-metrics-type-enum-filter.input';

@InputType()
export class EnumPerformanceMetricsTypeEnumWithAggregatesFilter {

    @Field(() => PerformanceMetricsTypeEnum, {nullable:true})
    equals?: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    in?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    notIn?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => NestedEnumPerformanceMetricsTypeEnumWithAggregatesFilter, {nullable:true})
    not?: NestedEnumPerformanceMetricsTypeEnumWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumPerformanceMetricsTypeEnumFilter, {nullable:true})
    _min?: NestedEnumPerformanceMetricsTypeEnumFilter;

    @Field(() => NestedEnumPerformanceMetricsTypeEnumFilter, {nullable:true})
    _max?: NestedEnumPerformanceMetricsTypeEnumFilter;
}
