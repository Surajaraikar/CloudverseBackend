import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from './performance-metrics-type.enum';
import { NestedEnumPerformanceMetricsTypeEnumFilter } from './nested-enum-performance-metrics-type-enum-filter.input';

@InputType()
export class EnumPerformanceMetricsTypeEnumFilter {

    @Field(() => PerformanceMetricsTypeEnum, {nullable:true})
    equals?: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    in?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    notIn?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => NestedEnumPerformanceMetricsTypeEnumFilter, {nullable:true})
    not?: NestedEnumPerformanceMetricsTypeEnumFilter;
}
