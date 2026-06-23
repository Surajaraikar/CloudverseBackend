import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCloudProviderFilter } from '../prisma/enum-cloud-provider-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { HideField } from '@nestjs/graphql';
import { ResourceDataListRelationFilter } from '../resource-data/resource-data-list-relation-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { RecommendationListRelationFilter } from '../recommendation/recommendation-list-relation-filter.input';
import { ResourceMetrics5mListRelationFilter } from '../resource-metrics-5-m/resource-metrics-5-m-list-relation-filter.input';
import { ResourceMetricsHourlyListRelationFilter } from '../resource-metrics-hourly/resource-metrics-hourly-list-relation-filter.input';
import { ResourceMetricsDailyListRelationFilter } from '../resource-metrics-daily/resource-metrics-daily-list-relation-filter.input';
import { ResourceMetricsWeeklyListRelationFilter } from '../resource-metrics-weekly/resource-metrics-weekly-list-relation-filter.input';
import { ResourceMetricsMonthlyListRelationFilter } from '../resource-metrics-monthly/resource-metrics-monthly-list-relation-filter.input';

@InputType()
export class RegionMappingWhereInput {

    @Field(() => [RegionMappingWhereInput], {nullable:true})
    AND?: Array<RegionMappingWhereInput>;

    @Field(() => [RegionMappingWhereInput], {nullable:true})
    OR?: Array<RegionMappingWhereInput>;

    @Field(() => [RegionMappingWhereInput], {nullable:true})
    NOT?: Array<RegionMappingWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    regionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    city?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    country?: StringFilter;

    @Field(() => EnumCloudProviderFilter, {nullable:true})
    provider?: EnumCloudProviderFilter;

    @HideField()
    variant?: JsonNullableFilter;

    @HideField()
    resourceData?: ResourceDataListRelationFilter;

    @HideField()
    createdAt?: DateTimeFilter;

    @HideField()
    updatedAt?: DateTimeFilter;

    @HideField()
    isDeleted?: BoolFilter;

    @Field(() => RecommendationListRelationFilter, {nullable:true})
    Recommendation?: RecommendationListRelationFilter;

    @Field(() => ResourceMetrics5mListRelationFilter, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mListRelationFilter;

    @Field(() => ResourceMetricsHourlyListRelationFilter, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyListRelationFilter;

    @Field(() => ResourceMetricsDailyListRelationFilter, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyListRelationFilter;

    @Field(() => ResourceMetricsWeeklyListRelationFilter, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyListRelationFilter;

    @Field(() => ResourceMetricsMonthlyListRelationFilter, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyListRelationFilter;
}
