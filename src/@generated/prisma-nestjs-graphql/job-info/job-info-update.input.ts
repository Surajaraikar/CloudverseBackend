import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput } from '../resource-type/resource-type-update-one-required-without-job-info-nested.input';
import { IntegrationUpdateOneRequiredWithoutJobInfoNestedInput } from '../integration/integration-update-one-required-without-job-info-nested.input';
import { EnumJobStatusFieldUpdateOperationsInput } from '../prisma/enum-job-status-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { ResourceDataUpdateManyWithoutJobInfoNestedInput } from '../resource-data/resource-data-update-many-without-job-info-nested.input';
import { CostDailyUpdateManyWithoutJobInfoNestedInput } from '../cost-daily/cost-daily-update-many-without-job-info-nested.input';
import { CostDailyByRegionUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-region/cost-daily-by-region-update-many-without-job-info-nested.input';
import { CostDailyByZoneUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-zone/cost-daily-by-zone-update-many-without-job-info-nested.input';
import { CostDailyByDepartmentUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-department/cost-daily-by-department-update-many-without-job-info-nested.input';
import { CostWeeklyUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly/cost-weekly-update-many-without-job-info-nested.input';
import { CostWeeklyByRegionUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-region/cost-weekly-by-region-update-many-without-job-info-nested.input';
import { CostWeeklyByZoneUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-update-many-without-job-info-nested.input';
import { CostWeeklyByDepartmentUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-department/cost-weekly-by-department-update-many-without-job-info-nested.input';
import { CostMonthlyUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly/cost-monthly-update-many-without-job-info-nested.input';
import { CostMonthlyByRegionUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-region/cost-monthly-by-region-update-many-without-job-info-nested.input';
import { CostMonthlyByZoneUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-update-many-without-job-info-nested.input';
import { CostMonthlyByDepartmentUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-department/cost-monthly-by-department-update-many-without-job-info-nested.input';
import { CostMonthlyByIntegrationUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-update-many-without-job-info-nested.input';
import { CostQuarterlyUpdateManyWithoutJobInfoNestedInput } from '../cost-quarterly/cost-quarterly-update-many-without-job-info-nested.input';
import { CostMonthlyByResourceTypeUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-update-many-without-job-info-nested.input';
import { CostWeeklyByResourceTypeUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-update-many-without-job-info-nested.input';
import { CostDailyByResourceTypeUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-update-many-without-job-info-nested.input';
import { RecommendationUpdateManyWithoutJobInfoNestedInput } from '../recommendation/recommendation-update-many-without-job-info-nested.input';
import { RecommenderInsightUpdateManyWithoutJobInfoNestedInput } from '../recommender-insight/recommender-insight-update-many-without-job-info-nested.input';
import { ResourceMetrics5mUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-5-m/resource-metrics-5-m-update-many-without-job-info-nested.input';
import { ResourceMetricsDailyUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-daily/resource-metrics-daily-update-many-without-job-info-nested.input';
import { ResourceMetricsHourlyUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-hourly/resource-metrics-hourly-update-many-without-job-info-nested.input';
import { ResourceMetricsWeeklyUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-weekly/resource-metrics-weekly-update-many-without-job-info-nested.input';
import { ResourceMetricsMonthlyUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-monthly/resource-metrics-monthly-update-many-without-job-info-nested.input';

@InputType()
export class JobInfoUpdateInput {

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    name?: NullableStringFieldUpdateOperationsInput;

    @Field(() => ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput, {nullable:true})
    resourceType?: ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput;

    @Field(() => IntegrationUpdateOneRequiredWithoutJobInfoNestedInput, {nullable:true})
    integration?: IntegrationUpdateOneRequiredWithoutJobInfoNestedInput;

    @Field(() => EnumJobStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumJobStatusFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => ResourceDataUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceData?: ResourceDataUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDaily?: CostDailyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByRegionUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByRegion?: CostDailyByRegionUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByZoneUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByZone?: CostDailyByZoneUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByDepartmentUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByDepartment?: CostDailyByDepartmentUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeekly?: CostWeeklyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByRegionUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByRegion?: CostWeeklyByRegionUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByZoneUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByZone?: CostWeeklyByZoneUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByDepartmentUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByDepartment?: CostWeeklyByDepartmentUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthly?: CostMonthlyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByRegionUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByRegion?: CostMonthlyByRegionUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByZoneUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByZone?: CostMonthlyByZoneUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByDepartmentUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByDepartment?: CostMonthlyByDepartmentUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByIntegrationUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByIntegration?: CostMonthlyByIntegrationUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostQuarterlyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costQuarterly?: CostQuarterlyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByResourceTypeUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByResourceTypeUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByResourceTypeUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeUpdateManyWithoutJobInfoNestedInput;

    @Field(() => RecommendationUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    recommendation?: RecommendationUpdateManyWithoutJobInfoNestedInput;

    @Field(() => RecommenderInsightUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetrics5mUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsDailyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsHourlyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsWeeklyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsMonthlyUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUpdateManyWithoutJobInfoNestedInput;
}
