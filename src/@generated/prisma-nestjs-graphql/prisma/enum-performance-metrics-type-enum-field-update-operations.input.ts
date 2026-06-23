import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from './performance-metrics-type.enum';

@InputType()
export class EnumPerformanceMetricsTypeEnumFieldUpdateOperationsInput {

    @Field(() => PerformanceMetricsTypeEnum, {nullable:true})
    set?: keyof typeof PerformanceMetricsTypeEnum;
}
