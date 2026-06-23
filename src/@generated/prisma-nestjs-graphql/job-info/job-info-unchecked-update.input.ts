import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumJobStatusFieldUpdateOperationsInput } from '../prisma/enum-job-status-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { ResourceDataUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-data/resource-data-unchecked-update-many-without-job-info-nested.input';
import { CostDailyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-daily/cost-daily-unchecked-update-many-without-job-info-nested.input';
import { CostDailyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-region/cost-daily-by-region-unchecked-update-many-without-job-info-nested.input';
import { CostDailyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-zone/cost-daily-by-zone-unchecked-update-many-without-job-info-nested.input';
import { CostDailyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-department/cost-daily-by-department-unchecked-update-many-without-job-info-nested.input';
import { CostWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly/cost-weekly-unchecked-update-many-without-job-info-nested.input';
import { CostWeeklyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-region/cost-weekly-by-region-unchecked-update-many-without-job-info-nested.input';
import { CostWeeklyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-unchecked-update-many-without-job-info-nested.input';
import { CostWeeklyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-department/cost-weekly-by-department-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly/cost-monthly-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-region/cost-monthly-by-region-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-department/cost-monthly-by-department-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyByIntegrationUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-unchecked-update-many-without-job-info-nested.input';
import { CostQuarterlyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-quarterly/cost-quarterly-unchecked-update-many-without-job-info-nested.input';
import { CostMonthlyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-unchecked-update-many-without-job-info-nested.input';
import { CostWeeklyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-unchecked-update-many-without-job-info-nested.input';
import { CostDailyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-unchecked-update-many-without-job-info-nested.input';
import { RecommendationUncheckedUpdateManyWithoutJobInfoNestedInput } from '../recommendation/recommendation-unchecked-update-many-without-job-info-nested.input';
import { RecommenderInsightUncheckedUpdateManyWithoutJobInfoNestedInput } from '../recommender-insight/recommender-insight-unchecked-update-many-without-job-info-nested.input';
import { ResourceMetrics5mUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-5-m/resource-metrics-5-m-unchecked-update-many-without-job-info-nested.input';
import { ResourceMetricsDailyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-daily/resource-metrics-daily-unchecked-update-many-without-job-info-nested.input';
import { ResourceMetricsHourlyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-hourly/resource-metrics-hourly-unchecked-update-many-without-job-info-nested.input';
import { ResourceMetricsWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-weekly/resource-metrics-weekly-unchecked-update-many-without-job-info-nested.input';
import { ResourceMetricsMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput } from '../resource-metrics-monthly/resource-metrics-monthly-unchecked-update-many-without-job-info-nested.input';

@InputType()
export class JobInfoUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    name?: NullableStringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    resourceTypeId?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    integrationId?: IntFieldUpdateOperationsInput;

    @Field(() => EnumJobStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumJobStatusFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => ResourceDataUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceData?: ResourceDataUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDaily?: CostDailyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByRegion?: CostDailyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByZone?: CostDailyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costDailyByDepartment?: CostDailyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeekly?: CostWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByRegion?: CostWeeklyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByZone?: CostWeeklyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costWeeklyByDepartment?: CostWeeklyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthly?: CostMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByRegion?: CostMonthlyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByZone?: CostMonthlyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByDepartment?: CostMonthlyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByIntegrationUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costMonthlyByIntegration?: CostMonthlyByIntegrationUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostQuarterlyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    costQuarterly?: CostQuarterlyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostMonthlyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostWeeklyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => CostDailyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => RecommendationUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    recommendation?: RecommendationUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => RecommenderInsightUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetrics5mUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsDailyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsHourlyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput;

    @Field(() => ResourceMetricsMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput;
}
