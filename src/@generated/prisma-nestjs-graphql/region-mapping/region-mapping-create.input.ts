import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { HideField } from '@nestjs/graphql';
import { ResourceDataCreateNestedManyWithoutRegionInput } from '../resource-data/resource-data-create-nested-many-without-region.input';
import { RecommendationCreateNestedManyWithoutRegionInput } from '../recommendation/recommendation-create-nested-many-without-region.input';
import { ResourceMetrics5mCreateNestedManyWithoutRegionInput } from '../resource-metrics-5-m/resource-metrics-5-m-create-nested-many-without-region.input';
import { ResourceMetricsHourlyCreateNestedManyWithoutRegionInput } from '../resource-metrics-hourly/resource-metrics-hourly-create-nested-many-without-region.input';
import { ResourceMetricsDailyCreateNestedManyWithoutRegionInput } from '../resource-metrics-daily/resource-metrics-daily-create-nested-many-without-region.input';
import { ResourceMetricsWeeklyCreateNestedManyWithoutRegionInput } from '../resource-metrics-weekly/resource-metrics-weekly-create-nested-many-without-region.input';
import { ResourceMetricsMonthlyCreateNestedManyWithoutRegionInput } from '../resource-metrics-monthly/resource-metrics-monthly-create-nested-many-without-region.input';

@InputType()
export class RegionMappingCreateInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    name!: string;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    regionId!: string;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    city!: string;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    country!: string;

    @Field(() => CloudProvider, {nullable:false})
    @Validator.IsNotEmpty()
    provider!: keyof typeof CloudProvider;

    @HideField()
    variant?: any;

    @HideField()
    resourceData?: ResourceDataCreateNestedManyWithoutRegionInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    isDeleted?: boolean;

    @Field(() => RecommendationCreateNestedManyWithoutRegionInput, {nullable:true})
    Recommendation?: RecommendationCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetrics5mCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsHourlyCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsDailyCreateNestedManyWithoutRegionInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsWeeklyCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsMonthlyCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyCreateNestedManyWithoutRegionInput;
}
