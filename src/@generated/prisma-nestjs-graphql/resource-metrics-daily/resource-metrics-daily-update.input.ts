import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumPerformanceMetricsTypeEnumFieldUpdateOperationsInput } from '../prisma/enum-performance-metrics-type-enum-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { HideField } from '@nestjs/graphql';
import { RegionMappingUpdateOneWithoutResourceMetricsDailyNestedInput } from '../region-mapping/region-mapping-update-one-without-resource-metrics-daily-nested.input';
import { JobInfoUpdateOneRequiredWithoutResourceMetricsDailyNestedInput } from '../job-info/job-info-update-one-required-without-resource-metrics-daily-nested.input';

@InputType()
export class ResourceMetricsDailyUpdateInput {

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    label?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumPerformanceMetricsTypeEnumFieldUpdateOperationsInput, {nullable:true})
    type?: EnumPerformanceMetricsTypeEnumFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    cloudId?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    datetime?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    avgValue?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    minValue?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    maxValue?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    totalValue?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unit?: StringFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => RegionMappingUpdateOneWithoutResourceMetricsDailyNestedInput, {nullable:true})
    region?: RegionMappingUpdateOneWithoutResourceMetricsDailyNestedInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutResourceMetricsDailyNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutResourceMetricsDailyNestedInput;
}
