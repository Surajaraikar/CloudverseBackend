import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { ResourceTypeRelationFilter } from '../resource-type/resource-type-relation-filter.input';
import { IntegrationRelationFilter } from '../integration/integration-relation-filter.input';
import { EnumJobStatusFilter } from '../prisma/enum-job-status-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { ResourceDataListRelationFilter } from '../resource-data/resource-data-list-relation-filter.input';
import { CostDailyListRelationFilter } from '../cost-daily/cost-daily-list-relation-filter.input';
import { CostDailyByRegionListRelationFilter } from '../cost-daily-by-region/cost-daily-by-region-list-relation-filter.input';
import { CostDailyByZoneListRelationFilter } from '../cost-daily-by-zone/cost-daily-by-zone-list-relation-filter.input';
import { CostDailyByDepartmentListRelationFilter } from '../cost-daily-by-department/cost-daily-by-department-list-relation-filter.input';
import { CostWeeklyListRelationFilter } from '../cost-weekly/cost-weekly-list-relation-filter.input';
import { CostWeeklyByRegionListRelationFilter } from '../cost-weekly-by-region/cost-weekly-by-region-list-relation-filter.input';
import { CostWeeklyByZoneListRelationFilter } from '../cost-weekly-by-zone/cost-weekly-by-zone-list-relation-filter.input';
import { CostWeeklyByDepartmentListRelationFilter } from '../cost-weekly-by-department/cost-weekly-by-department-list-relation-filter.input';
import { CostMonthlyListRelationFilter } from '../cost-monthly/cost-monthly-list-relation-filter.input';
import { CostMonthlyByRegionListRelationFilter } from '../cost-monthly-by-region/cost-monthly-by-region-list-relation-filter.input';
import { CostMonthlyByZoneListRelationFilter } from '../cost-monthly-by-zone/cost-monthly-by-zone-list-relation-filter.input';
import { CostMonthlyByDepartmentListRelationFilter } from '../cost-monthly-by-department/cost-monthly-by-department-list-relation-filter.input';
import { CostMonthlyByIntegrationListRelationFilter } from '../cost-monthly-by-integration/cost-monthly-by-integration-list-relation-filter.input';
import { CostQuarterlyListRelationFilter } from '../cost-quarterly/cost-quarterly-list-relation-filter.input';
import { CostMonthlyByResourceTypeListRelationFilter } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-list-relation-filter.input';
import { CostWeeklyByResourceTypeListRelationFilter } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-list-relation-filter.input';
import { CostDailyByResourceTypeListRelationFilter } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-list-relation-filter.input';
import { RecommendationListRelationFilter } from '../recommendation/recommendation-list-relation-filter.input';
import { RecommenderInsightListRelationFilter } from '../recommender-insight/recommender-insight-list-relation-filter.input';
import { ResourceMetrics5mListRelationFilter } from '../resource-metrics-5-m/resource-metrics-5-m-list-relation-filter.input';
import { ResourceMetricsDailyListRelationFilter } from '../resource-metrics-daily/resource-metrics-daily-list-relation-filter.input';
import { ResourceMetricsHourlyListRelationFilter } from '../resource-metrics-hourly/resource-metrics-hourly-list-relation-filter.input';
import { ResourceMetricsWeeklyListRelationFilter } from '../resource-metrics-weekly/resource-metrics-weekly-list-relation-filter.input';
import { ResourceMetricsMonthlyListRelationFilter } from '../resource-metrics-monthly/resource-metrics-monthly-list-relation-filter.input';

@InputType()
export class JobInfoWhereInput {

    @Field(() => [JobInfoWhereInput], {nullable:true})
    AND?: Array<JobInfoWhereInput>;

    @Field(() => [JobInfoWhereInput], {nullable:true})
    OR?: Array<JobInfoWhereInput>;

    @Field(() => [JobInfoWhereInput], {nullable:true})
    NOT?: Array<JobInfoWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    name?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    resourceTypeId?: IntFilter;

    @Field(() => ResourceTypeRelationFilter, {nullable:true})
    resourceType?: ResourceTypeRelationFilter;

    @Field(() => IntFilter, {nullable:true})
    integrationId?: IntFilter;

    @Field(() => IntegrationRelationFilter, {nullable:true})
    integration?: IntegrationRelationFilter;

    @Field(() => EnumJobStatusFilter, {nullable:true})
    status?: EnumJobStatusFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => ResourceDataListRelationFilter, {nullable:true})
    resourceData?: ResourceDataListRelationFilter;

    @Field(() => CostDailyListRelationFilter, {nullable:true})
    costDaily?: CostDailyListRelationFilter;

    @Field(() => CostDailyByRegionListRelationFilter, {nullable:true})
    costDailyByRegion?: CostDailyByRegionListRelationFilter;

    @Field(() => CostDailyByZoneListRelationFilter, {nullable:true})
    costDailyByZone?: CostDailyByZoneListRelationFilter;

    @Field(() => CostDailyByDepartmentListRelationFilter, {nullable:true})
    costDailyByDepartment?: CostDailyByDepartmentListRelationFilter;

    @Field(() => CostWeeklyListRelationFilter, {nullable:true})
    costWeekly?: CostWeeklyListRelationFilter;

    @Field(() => CostWeeklyByRegionListRelationFilter, {nullable:true})
    costWeeklyByRegion?: CostWeeklyByRegionListRelationFilter;

    @Field(() => CostWeeklyByZoneListRelationFilter, {nullable:true})
    costWeeklyByZone?: CostWeeklyByZoneListRelationFilter;

    @Field(() => CostWeeklyByDepartmentListRelationFilter, {nullable:true})
    costWeeklyByDepartment?: CostWeeklyByDepartmentListRelationFilter;

    @Field(() => CostMonthlyListRelationFilter, {nullable:true})
    costMonthly?: CostMonthlyListRelationFilter;

    @Field(() => CostMonthlyByRegionListRelationFilter, {nullable:true})
    costMonthlyByRegion?: CostMonthlyByRegionListRelationFilter;

    @Field(() => CostMonthlyByZoneListRelationFilter, {nullable:true})
    costMonthlyByZone?: CostMonthlyByZoneListRelationFilter;

    @Field(() => CostMonthlyByDepartmentListRelationFilter, {nullable:true})
    costMonthlyByDepartment?: CostMonthlyByDepartmentListRelationFilter;

    @Field(() => CostMonthlyByIntegrationListRelationFilter, {nullable:true})
    costMonthlyByIntegration?: CostMonthlyByIntegrationListRelationFilter;

    @Field(() => CostQuarterlyListRelationFilter, {nullable:true})
    costQuarterly?: CostQuarterlyListRelationFilter;

    @Field(() => CostMonthlyByResourceTypeListRelationFilter, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeListRelationFilter;

    @Field(() => CostWeeklyByResourceTypeListRelationFilter, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeListRelationFilter;

    @Field(() => CostDailyByResourceTypeListRelationFilter, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeListRelationFilter;

    @Field(() => RecommendationListRelationFilter, {nullable:true})
    recommendation?: RecommendationListRelationFilter;

    @Field(() => RecommenderInsightListRelationFilter, {nullable:true})
    recommenderInsight?: RecommenderInsightListRelationFilter;

    @Field(() => ResourceMetrics5mListRelationFilter, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mListRelationFilter;

    @Field(() => ResourceMetricsDailyListRelationFilter, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyListRelationFilter;

    @Field(() => ResourceMetricsHourlyListRelationFilter, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyListRelationFilter;

    @Field(() => ResourceMetricsWeeklyListRelationFilter, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyListRelationFilter;

    @Field(() => ResourceMetricsMonthlyListRelationFilter, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyListRelationFilter;
}
