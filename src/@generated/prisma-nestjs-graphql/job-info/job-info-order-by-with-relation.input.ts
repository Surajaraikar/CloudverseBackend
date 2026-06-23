import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceTypeOrderByWithRelationInput } from '../resource-type/resource-type-order-by-with-relation.input';
import { IntegrationOrderByWithRelationInput } from '../integration/integration-order-by-with-relation.input';
import { ResourceDataOrderByRelationAggregateInput } from '../resource-data/resource-data-order-by-relation-aggregate.input';
import { CostDailyOrderByRelationAggregateInput } from '../cost-daily/cost-daily-order-by-relation-aggregate.input';
import { CostDailyByRegionOrderByRelationAggregateInput } from '../cost-daily-by-region/cost-daily-by-region-order-by-relation-aggregate.input';
import { CostDailyByZoneOrderByRelationAggregateInput } from '../cost-daily-by-zone/cost-daily-by-zone-order-by-relation-aggregate.input';
import { CostDailyByDepartmentOrderByRelationAggregateInput } from '../cost-daily-by-department/cost-daily-by-department-order-by-relation-aggregate.input';
import { CostWeeklyOrderByRelationAggregateInput } from '../cost-weekly/cost-weekly-order-by-relation-aggregate.input';
import { CostWeeklyByRegionOrderByRelationAggregateInput } from '../cost-weekly-by-region/cost-weekly-by-region-order-by-relation-aggregate.input';
import { CostWeeklyByZoneOrderByRelationAggregateInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-order-by-relation-aggregate.input';
import { CostWeeklyByDepartmentOrderByRelationAggregateInput } from '../cost-weekly-by-department/cost-weekly-by-department-order-by-relation-aggregate.input';
import { CostMonthlyOrderByRelationAggregateInput } from '../cost-monthly/cost-monthly-order-by-relation-aggregate.input';
import { CostMonthlyByRegionOrderByRelationAggregateInput } from '../cost-monthly-by-region/cost-monthly-by-region-order-by-relation-aggregate.input';
import { CostMonthlyByZoneOrderByRelationAggregateInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-order-by-relation-aggregate.input';
import { CostMonthlyByDepartmentOrderByRelationAggregateInput } from '../cost-monthly-by-department/cost-monthly-by-department-order-by-relation-aggregate.input';
import { CostMonthlyByIntegrationOrderByRelationAggregateInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-order-by-relation-aggregate.input';
import { CostQuarterlyOrderByRelationAggregateInput } from '../cost-quarterly/cost-quarterly-order-by-relation-aggregate.input';
import { CostMonthlyByResourceTypeOrderByRelationAggregateInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-order-by-relation-aggregate.input';
import { CostWeeklyByResourceTypeOrderByRelationAggregateInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-order-by-relation-aggregate.input';
import { CostDailyByResourceTypeOrderByRelationAggregateInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-order-by-relation-aggregate.input';
import { RecommendationOrderByRelationAggregateInput } from '../recommendation/recommendation-order-by-relation-aggregate.input';
import { RecommenderInsightOrderByRelationAggregateInput } from '../recommender-insight/recommender-insight-order-by-relation-aggregate.input';
import { ResourceMetrics5mOrderByRelationAggregateInput } from '../resource-metrics-5-m/resource-metrics-5-m-order-by-relation-aggregate.input';
import { ResourceMetricsDailyOrderByRelationAggregateInput } from '../resource-metrics-daily/resource-metrics-daily-order-by-relation-aggregate.input';
import { ResourceMetricsHourlyOrderByRelationAggregateInput } from '../resource-metrics-hourly/resource-metrics-hourly-order-by-relation-aggregate.input';
import { ResourceMetricsWeeklyOrderByRelationAggregateInput } from '../resource-metrics-weekly/resource-metrics-weekly-order-by-relation-aggregate.input';
import { ResourceMetricsMonthlyOrderByRelationAggregateInput } from '../resource-metrics-monthly/resource-metrics-monthly-order-by-relation-aggregate.input';

@InputType()
export class JobInfoOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeId?: keyof typeof SortOrder;

    @Field(() => ResourceTypeOrderByWithRelationInput, {nullable:true})
    resourceType?: ResourceTypeOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    integrationId?: keyof typeof SortOrder;

    @Field(() => IntegrationOrderByWithRelationInput, {nullable:true})
    integration?: IntegrationOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => ResourceDataOrderByRelationAggregateInput, {nullable:true})
    resourceData?: ResourceDataOrderByRelationAggregateInput;

    @Field(() => CostDailyOrderByRelationAggregateInput, {nullable:true})
    costDaily?: CostDailyOrderByRelationAggregateInput;

    @Field(() => CostDailyByRegionOrderByRelationAggregateInput, {nullable:true})
    costDailyByRegion?: CostDailyByRegionOrderByRelationAggregateInput;

    @Field(() => CostDailyByZoneOrderByRelationAggregateInput, {nullable:true})
    costDailyByZone?: CostDailyByZoneOrderByRelationAggregateInput;

    @Field(() => CostDailyByDepartmentOrderByRelationAggregateInput, {nullable:true})
    costDailyByDepartment?: CostDailyByDepartmentOrderByRelationAggregateInput;

    @Field(() => CostWeeklyOrderByRelationAggregateInput, {nullable:true})
    costWeekly?: CostWeeklyOrderByRelationAggregateInput;

    @Field(() => CostWeeklyByRegionOrderByRelationAggregateInput, {nullable:true})
    costWeeklyByRegion?: CostWeeklyByRegionOrderByRelationAggregateInput;

    @Field(() => CostWeeklyByZoneOrderByRelationAggregateInput, {nullable:true})
    costWeeklyByZone?: CostWeeklyByZoneOrderByRelationAggregateInput;

    @Field(() => CostWeeklyByDepartmentOrderByRelationAggregateInput, {nullable:true})
    costWeeklyByDepartment?: CostWeeklyByDepartmentOrderByRelationAggregateInput;

    @Field(() => CostMonthlyOrderByRelationAggregateInput, {nullable:true})
    costMonthly?: CostMonthlyOrderByRelationAggregateInput;

    @Field(() => CostMonthlyByRegionOrderByRelationAggregateInput, {nullable:true})
    costMonthlyByRegion?: CostMonthlyByRegionOrderByRelationAggregateInput;

    @Field(() => CostMonthlyByZoneOrderByRelationAggregateInput, {nullable:true})
    costMonthlyByZone?: CostMonthlyByZoneOrderByRelationAggregateInput;

    @Field(() => CostMonthlyByDepartmentOrderByRelationAggregateInput, {nullable:true})
    costMonthlyByDepartment?: CostMonthlyByDepartmentOrderByRelationAggregateInput;

    @Field(() => CostMonthlyByIntegrationOrderByRelationAggregateInput, {nullable:true})
    costMonthlyByIntegration?: CostMonthlyByIntegrationOrderByRelationAggregateInput;

    @Field(() => CostQuarterlyOrderByRelationAggregateInput, {nullable:true})
    costQuarterly?: CostQuarterlyOrderByRelationAggregateInput;

    @Field(() => CostMonthlyByResourceTypeOrderByRelationAggregateInput, {nullable:true})
    CostMonthlyByResourceType?: CostMonthlyByResourceTypeOrderByRelationAggregateInput;

    @Field(() => CostWeeklyByResourceTypeOrderByRelationAggregateInput, {nullable:true})
    CostWeeklyByResourceType?: CostWeeklyByResourceTypeOrderByRelationAggregateInput;

    @Field(() => CostDailyByResourceTypeOrderByRelationAggregateInput, {nullable:true})
    CostDailyByResourceType?: CostDailyByResourceTypeOrderByRelationAggregateInput;

    @Field(() => RecommendationOrderByRelationAggregateInput, {nullable:true})
    recommendation?: RecommendationOrderByRelationAggregateInput;

    @Field(() => RecommenderInsightOrderByRelationAggregateInput, {nullable:true})
    recommenderInsight?: RecommenderInsightOrderByRelationAggregateInput;

    @Field(() => ResourceMetrics5mOrderByRelationAggregateInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsDailyOrderByRelationAggregateInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsHourlyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsWeeklyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsMonthlyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyOrderByRelationAggregateInput;
}
