import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from './performance-metrics-type.enum';

@InputType()
export class NestedEnumPerformanceMetricsTypeEnumFilter {

    @Field(() => PerformanceMetricsTypeEnum, {nullable:true})
    equals?: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    in?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => [PerformanceMetricsTypeEnum], {nullable:true})
    notIn?: Array<keyof typeof PerformanceMetricsTypeEnum>;

    @Field(() => NestedEnumPerformanceMetricsTypeEnumFilter, {nullable:true})
    not?: NestedEnumPerformanceMetricsTypeEnumFilter;
}
