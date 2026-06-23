import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCloudProviderFieldUpdateOperationsInput } from '../prisma/enum-cloud-provider-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { HideField } from '@nestjs/graphql';
import { ResourceDataUpdateManyWithoutRegionNestedInput } from '../resource-data/resource-data-update-many-without-region-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { RecommendationUpdateManyWithoutRegionNestedInput } from '../recommendation/recommendation-update-many-without-region-nested.input';
import { ResourceMetrics5mUpdateManyWithoutRegionNestedInput } from '../resource-metrics-5-m/resource-metrics-5-m-update-many-without-region-nested.input';
import { ResourceMetricsHourlyUpdateManyWithoutRegionNestedInput } from '../resource-metrics-hourly/resource-metrics-hourly-update-many-without-region-nested.input';
import { ResourceMetricsDailyUpdateManyWithoutRegionNestedInput } from '../resource-metrics-daily/resource-metrics-daily-update-many-without-region-nested.input';
import { ResourceMetricsWeeklyUpdateManyWithoutRegionNestedInput } from '../resource-metrics-weekly/resource-metrics-weekly-update-many-without-region-nested.input';
import { ResourceMetricsMonthlyUpdateManyWithoutRegionNestedInput } from '../resource-metrics-monthly/resource-metrics-monthly-update-many-without-region-nested.input';

@InputType()
export class RegionMappingUpdateInput {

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
    resourceData?: ResourceDataUpdateManyWithoutRegionNestedInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => RecommendationUpdateManyWithoutRegionNestedInput, {nullable:true})
    Recommendation?: RecommendationUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetrics5mUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsHourlyUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsDailyUpdateManyWithoutRegionNestedInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsWeeklyUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUpdateManyWithoutRegionNestedInput;

    @Field(() => ResourceMetricsMonthlyUpdateManyWithoutRegionNestedInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUpdateManyWithoutRegionNestedInput;
}
