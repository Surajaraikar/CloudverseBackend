import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { HideField } from '@nestjs/graphql';
import { ResourceDataUncheckedCreateNestedManyWithoutRegionInput } from '../resource-data/resource-data-unchecked-create-nested-many-without-region.input';
import { RecommendationUncheckedCreateNestedManyWithoutRegionInput } from '../recommendation/recommendation-unchecked-create-nested-many-without-region.input';
import { ResourceMetrics5mUncheckedCreateNestedManyWithoutRegionInput } from '../resource-metrics-5-m/resource-metrics-5-m-unchecked-create-nested-many-without-region.input';
import { ResourceMetricsHourlyUncheckedCreateNestedManyWithoutRegionInput } from '../resource-metrics-hourly/resource-metrics-hourly-unchecked-create-nested-many-without-region.input';
import { ResourceMetricsDailyUncheckedCreateNestedManyWithoutRegionInput } from '../resource-metrics-daily/resource-metrics-daily-unchecked-create-nested-many-without-region.input';
import { ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutRegionInput } from '../resource-metrics-weekly/resource-metrics-weekly-unchecked-create-nested-many-without-region.input';
import { ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutRegionInput } from '../resource-metrics-monthly/resource-metrics-monthly-unchecked-create-nested-many-without-region.input';

@InputType()
export class RegionMappingUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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
    resourceData?: ResourceDataUncheckedCreateNestedManyWithoutRegionInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    isDeleted?: boolean;

    @Field(() => RecommendationUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    Recommendation?: RecommendationUncheckedCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetrics5mUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetrics5m?: ResourceMetrics5mUncheckedCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsHourlyUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsHourly?: ResourceMetricsHourlyUncheckedCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsDailyUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    ResourceMetricsDaily?: ResourceMetricsDailyUncheckedCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsWeekly?: ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutRegionInput;

    @Field(() => ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutRegionInput, {nullable:true})
    resourceMetricsMonthly?: ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutRegionInput;
}
