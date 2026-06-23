import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCloudProviderFieldUpdateOperationsInput } from '../prisma/enum-cloud-provider-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { HideField } from '@nestjs/graphql';
import { ResourceDataUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-data/resource-data-unchecked-update-many-without-region-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { RecommendationUncheckedUpdateManyWithoutRegionNestedInput } from '../recommendation/recommendation-unchecked-update-many-without-region-nested.input';
import { ResourceMetrics5mUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-metrics-5-m/resource-metrics-5-m-unchecked-update-many-without-region-nested.input';
import { ResourceMetricsHourlyUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-metrics-hourly/resource-metrics-hourly-unchecked-update-many-without-region-nested.input';
import { ResourceMetricsDailyUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-metrics-daily/resource-metrics-daily-unchecked-update-many-without-region-nested.input';
import { ResourceMetricsWeeklyUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-metrics-weekly/resource-metrics-weekly-unchecked-update-many-without-region-nested.input';
import { ResourceMetricsMonthlyUncheckedUpdateManyWithoutRegionNestedInput } from '../resource-metrics-monthly/resource-metrics-monthly-unchecked-update-many-without-region-nested.input';

@InputType()
export class RegionMappingUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    regionId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    city?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    country?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCloudProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumCloudProviderFieldUpdateOperationsInput;

    @HideField()
    variant?: any;

    @HideField()
    resourceData?: ResourceDataUncheckedUpdateManyWithoutRegionNestedInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => RecommendationUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    Recommendation?: RecommendationUncheckedUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetrics5mUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUncheckedUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsHourlyUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUncheckedUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsDailyUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUncheckedUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsWeeklyUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUncheckedUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsMonthlyUncheckedUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUncheckedUpdateManyWithoutRegionNestedInput;
}
