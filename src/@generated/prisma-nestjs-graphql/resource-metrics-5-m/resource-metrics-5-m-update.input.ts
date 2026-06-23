import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumPerformanceMetricsTypeEnumFieldUpdateOperationsInput } from '../prisma/enum-performance-metrics-type-enum-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { HideField } from '@nestjs/graphql';
import { RegionMappingUpdateOneWithoutResourceMetrics5mNestedInput } from '../region-mapping/region-mapping-update-one-without-resource-metrics-5-m-nested.input';
import { JobInfoUpdateOneRequiredWithoutResourceMetrics5mNestedInput } from '../job-info/job-info-update-one-required-without-resource-metrics-5-m-nested.input';

@InputType()
export class ResourceMetrics5mUpdateInput {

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

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unit?: StringFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => RegionMappingUpdateOneWithoutResourceMetrics5mNestedInput, {nullable:true})
    region?: RegionMappingUpdateOneWithoutResourceMetrics5mNestedInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutResourceMetrics5mNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutResourceMetrics5mNestedInput;
}
