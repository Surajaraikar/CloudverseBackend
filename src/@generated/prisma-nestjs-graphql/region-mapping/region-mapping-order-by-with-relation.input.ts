import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { HideField } from '@nestjs/graphql';
import { ResourceDataOrderByRelationAggregateInput } from '../resource-data/resource-data-order-by-relation-aggregate.input';
import { RecommendationOrderByRelationAggregateInput } from '../recommendation/recommendation-order-by-relation-aggregate.input';
import { ResourceMetrics5mOrderByRelationAggregateInput } from '../resource-metrics-5-m/resource-metrics-5-m-order-by-relation-aggregate.input';
import { ResourceMetricsHourlyOrderByRelationAggregateInput } from '../resource-metrics-hourly/resource-metrics-hourly-order-by-relation-aggregate.input';
import { ResourceMetricsDailyOrderByRelationAggregateInput } from '../resource-metrics-daily/resource-metrics-daily-order-by-relation-aggregate.input';
import { ResourceMetricsWeeklyOrderByRelationAggregateInput } from '../resource-metrics-weekly/resource-metrics-weekly-order-by-relation-aggregate.input';
import { ResourceMetricsMonthlyOrderByRelationAggregateInput } from '../resource-metrics-monthly/resource-metrics-monthly-order-by-relation-aggregate.input';

@InputType()
export class RegionMappingOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    regionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    city?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    country?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @HideField()
    variant?: SortOrderInput;

    @HideField()
    resourceData?: ResourceDataOrderByRelationAggregateInput;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @Field(() => RecommendationOrderByRelationAggregateInput, {nullable:true})
    Recommendation?: RecommendationOrderByRelationAggregateInput;

    @Field(() => ResourceMetrics5mOrderByRelationAggregateInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsHourlyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsDailyOrderByRelationAggregateInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsWeeklyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyOrderByRelationAggregateInput;

    @Field(() => ResourceMetricsMonthlyOrderByRelationAggregateInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyOrderByRelationAggregateInput;
}
