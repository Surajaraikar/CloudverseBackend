import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobStatus } from '../prisma/job-status.enum';
import { ResourceDataUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-data/resource-data-unchecked-create-nested-many-without-job-info.input';
import { CostDailyUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-daily/cost-daily-unchecked-create-nested-many-without-job-info.input';
import { CostDailyByRegionUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-region/cost-daily-by-region-unchecked-create-nested-many-without-job-info.input';
import { CostDailyByZoneUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-zone/cost-daily-by-zone-unchecked-create-nested-many-without-job-info.input';
import { CostDailyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-department/cost-daily-by-department-unchecked-create-nested-many-without-job-info.input';
import { CostWeeklyUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-weekly/cost-weekly-unchecked-create-nested-many-without-job-info.input';
import { CostWeeklyByRegionUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-region/cost-weekly-by-region-unchecked-create-nested-many-without-job-info.input';
import { CostWeeklyByZoneUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-unchecked-create-nested-many-without-job-info.input';
import { CostWeeklyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-department/cost-weekly-by-department-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly/cost-monthly-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyByRegionUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-region/cost-monthly-by-region-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyByZoneUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-department/cost-monthly-by-department-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyByIntegrationUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-unchecked-create-nested-many-without-job-info.input';
import { CostQuarterlyUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-quarterly/cost-quarterly-unchecked-create-nested-many-without-job-info.input';
import { CostMonthlyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-unchecked-create-nested-many-without-job-info.input';
import { CostWeeklyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-unchecked-create-nested-many-without-job-info.input';
import { CostDailyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-unchecked-create-nested-many-without-job-info.input';
import { RecommendationUncheckedCreateNestedManyWithoutJobInfoInput } from '../recommendation/recommendation-unchecked-create-nested-many-without-job-info.input';
import { RecommenderInsightUncheckedCreateNestedManyWithoutJobInfoInput } from '../recommender-insight/recommender-insight-unchecked-create-nested-many-without-job-info.input';
import { ResourceMetrics5mUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-5-m/resource-metrics-5-m-unchecked-create-nested-many-without-job-info.input';
import { ResourceMetricsDailyUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-daily/resource-metrics-daily-unchecked-create-nested-many-without-job-info.input';
import { ResourceMetricsHourlyUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-hourly/resource-metrics-hourly-unchecked-create-nested-many-without-job-info.input';
import { ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-weekly/resource-metrics-weekly-unchecked-create-nested-many-without-job-info.input';
import { ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-monthly/resource-metrics-monthly-unchecked-create-nested-many-without-job-info.input';

@InputType()
export class JobInfoUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    resourceTypeId!: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    integrationId!: number;

    @Field(() => JobStatus, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(JobStatus)
    status?: keyof typeof JobStatus;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsBoolean()
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;

    @Field(() => ResourceDataUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceData?: ResourceDataUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costDaily?: CostDailyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyByRegionUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costDailyByRegion?: CostDailyByRegionUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyByZoneUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costDailyByZone?: CostDailyByZoneUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costDailyByDepartment?: CostDailyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costWeekly?: CostWeeklyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyByRegionUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costWeeklyByRegion?: CostWeeklyByRegionUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyByZoneUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costWeeklyByZone?: CostWeeklyByZoneUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costWeeklyByDepartment?: CostWeeklyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costMonthly?: CostMonthlyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByRegionUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costMonthlyByRegion?: CostMonthlyByRegionUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByZoneUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costMonthlyByZone?: CostMonthlyByZoneUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costMonthlyByDepartment?: CostMonthlyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByIntegrationUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costMonthlyByIntegration?: CostMonthlyByIntegrationUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostQuarterlyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    costQuarterly?: CostQuarterlyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => RecommendationUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    recommendation?: RecommendationUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => RecommenderInsightUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetrics5mUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsDailyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsHourlyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutJobInfoInput;
}
