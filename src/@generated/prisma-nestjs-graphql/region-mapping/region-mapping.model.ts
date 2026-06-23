import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceData } from '../resource-data/resource-data.model';
import { Recommendation } from '../recommendation/recommendation.model';
import { ResourceMetrics5m } from '../resource-metrics-5-m/resource-metrics-5-m.model';
import { ResourceMetricsHourly } from '../resource-metrics-hourly/resource-metrics-hourly.model';
import { ResourceMetricsDaily } from '../resource-metrics-daily/resource-metrics-daily.model';
import { ResourceMetricsWeekly } from '../resource-metrics-weekly/resource-metrics-weekly.model';
import { ResourceMetricsMonthly } from '../resource-metrics-monthly/resource-metrics-monthly.model';
import { RegionMappingCount } from './region-mapping-count.output';

@ObjectType()
export class RegionMapping {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    regionId!: string;

    @Field(() => String, {nullable:false})
    city!: string;

    @Field(() => String, {nullable:false})
    country!: string;

    @Field(() => CloudProvider, {nullable:false})
    provider!: keyof typeof CloudProvider;

    @Field(() => GraphQLJSON, {nullable:true})
    variant!: any | null;

    @Field(() => [ResourceData], {nullable:true})
    resourceData?: Array<ResourceData>;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isDeleted!: boolean;

    @Field(() => [Recommendation], {nullable:true})
    Recommendation?: Array<Recommendation>;

    @Field(() => [ResourceMetrics5m], {nullable:true})
    resourceMetrics5m?: Array<ResourceMetrics5m>;

    @Field(() => [ResourceMetricsHourly], {nullable:true})
    resourceMetricsHourly?: Array<ResourceMetricsHourly>;

    @Field(() => [ResourceMetricsDaily], {nullable:true})
    ResourceMetricsDaily?: Array<ResourceMetricsDaily>;

    @Field(() => [ResourceMetricsWeekly], {nullable:true})
    resourceMetricsWeekly?: Array<ResourceMetricsWeekly>;

    @Field(() => [ResourceMetricsMonthly], {nullable:true})
    resourceMetricsMonthly?: Array<ResourceMetricsMonthly>;

    @Field(() => RegionMappingCount, {nullable:false})
    _count?: RegionMappingCount;
}
