import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ResourceTypeCreateNestedOneWithoutJobInfoInput } from '../resource-type/resource-type-create-nested-one-without-job-info.input';
import { HideField } from '@nestjs/graphql';
import { IntegrationCreateNestedOneWithoutJobInfoInput } from '../integration/integration-create-nested-one-without-job-info.input';
import { JobStatus } from '../prisma/job-status.enum';
import { ResourceDataCreateNestedManyWithoutJobInfoInput } from '../resource-data/resource-data-create-nested-many-without-job-info.input';
import { CostDailyCreateNestedManyWithoutJobInfoInput } from '../cost-daily/cost-daily-create-nested-many-without-job-info.input';
import { CostDailyByRegionCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-region/cost-daily-by-region-create-nested-many-without-job-info.input';
import { CostDailyByZoneCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-zone/cost-daily-by-zone-create-nested-many-without-job-info.input';
import { CostDailyByDepartmentCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-department/cost-daily-by-department-create-nested-many-without-job-info.input';
import { CostWeeklyCreateNestedManyWithoutJobInfoInput } from '../cost-weekly/cost-weekly-create-nested-many-without-job-info.input';
import { CostWeeklyByRegionCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-region/cost-weekly-by-region-create-nested-many-without-job-info.input';
import { CostWeeklyByZoneCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-create-nested-many-without-job-info.input';
import { CostWeeklyByDepartmentCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-department/cost-weekly-by-department-create-nested-many-without-job-info.input';
import { CostMonthlyCreateNestedManyWithoutJobInfoInput } from '../cost-monthly/cost-monthly-create-nested-many-without-job-info.input';
import { CostMonthlyByRegionCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-region/cost-monthly-by-region-create-nested-many-without-job-info.input';
import { CostMonthlyByZoneCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-create-nested-many-without-job-info.input';
import { CostMonthlyByDepartmentCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-department/cost-monthly-by-department-create-nested-many-without-job-info.input';
import { CostMonthlyByIntegrationCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-create-nested-many-without-job-info.input';
import { CostQuarterlyCreateNestedManyWithoutJobInfoInput } from '../cost-quarterly/cost-quarterly-create-nested-many-without-job-info.input';
import { CostMonthlyByResourceTypeCreateNestedManyWithoutJobInfoInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-create-nested-many-without-job-info.input';
import { CostWeeklyByResourceTypeCreateNestedManyWithoutJobInfoInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-create-nested-many-without-job-info.input';
import { CostDailyByResourceTypeCreateNestedManyWithoutJobInfoInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-create-nested-many-without-job-info.input';
import { RecommendationCreateNestedManyWithoutJobInfoInput } from '../recommendation/recommendation-create-nested-many-without-job-info.input';
import { RecommenderInsightCreateNestedManyWithoutJobInfoInput } from '../recommender-insight/recommender-insight-create-nested-many-without-job-info.input';
import { ResourceMetrics5mCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-5-m/resource-metrics-5-m-create-nested-many-without-job-info.input';
import { ResourceMetricsDailyCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-daily/resource-metrics-daily-create-nested-many-without-job-info.input';
import { ResourceMetricsHourlyCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-hourly/resource-metrics-hourly-create-nested-many-without-job-info.input';
import { ResourceMetricsWeeklyCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-weekly/resource-metrics-weekly-create-nested-many-without-job-info.input';
import { ResourceMetricsMonthlyCreateNestedManyWithoutJobInfoInput } from '../resource-metrics-monthly/resource-metrics-monthly-create-nested-many-without-job-info.input';

@InputType()
export class JobInfoCreateInput {

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @HideField()
    resourceType!: ResourceTypeCreateNestedOneWithoutJobInfoInput;

    @HideField()
    integration!: IntegrationCreateNestedOneWithoutJobInfoInput;

    @HideField()
    status?: keyof typeof JobStatus;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    resourceData?: ResourceDataCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costDaily?: CostDailyCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costDailyByRegion?: CostDailyByRegionCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costDailyByZone?: CostDailyByZoneCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costDailyByDepartment?: CostDailyByDepartmentCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costWeekly?: CostWeeklyCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costWeeklyByRegion?: CostWeeklyByRegionCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costWeeklyByZone?: CostWeeklyByZoneCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costWeeklyByDepartment?: CostWeeklyByDepartmentCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costMonthly?: CostMonthlyCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costMonthlyByRegion?: CostMonthlyByRegionCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costMonthlyByZone?: CostMonthlyByZoneCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costMonthlyByDepartment?: CostMonthlyByDepartmentCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costMonthlyByIntegration?: CostMonthlyByIntegrationCreateNestedManyWithoutJobInfoInput;

    @HideField()
    costQuarterly?: CostQuarterlyCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostMonthlyByResourceTypeCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostWeeklyByResourceTypeCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeCreateNestedManyWithoutJobInfoInput;

    @Field(() => CostDailyByResourceTypeCreateNestedManyWithoutJobInfoInput, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeCreateNestedManyWithoutJobInfoInput;

    @Field(() => RecommendationCreateNestedManyWithoutJobInfoInput, {nullable:true})
    recommendation?: RecommendationCreateNestedManyWithoutJobInfoInput;

    @Field(() => RecommenderInsightCreateNestedManyWithoutJobInfoInput, {nullable:true})
    recommenderInsight?: RecommenderInsightCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetrics5mCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsDailyCreateNestedManyWithoutJobInfoInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsHourlyCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsWeeklyCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyCreateNestedManyWithoutJobInfoInput;

    @Field(() => ResourceMetricsMonthlyCreateNestedManyWithoutJobInfoInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyCreateNestedManyWithoutJobInfoInput;
}
