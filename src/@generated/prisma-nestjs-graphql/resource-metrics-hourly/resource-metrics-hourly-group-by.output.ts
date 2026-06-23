import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { ResourceMetricsHourlyCountAggregate } from './resource-metrics-hourly-count-aggregate.output';
import { ResourceMetricsHourlyAvgAggregate } from './resource-metrics-hourly-avg-aggregate.output';
import { ResourceMetricsHourlySumAggregate } from './resource-metrics-hourly-sum-aggregate.output';
import { ResourceMetricsHourlyMinAggregate } from './resource-metrics-hourly-min-aggregate.output';
import { ResourceMetricsHourlyMaxAggregate } from './resource-metrics-hourly-max-aggregate.output';

@ObjectType()
export class ResourceMetricsHourlyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => PerformanceMetricsTypeEnum, {nullable:false})
    type!: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    @Field(() => Date, {nullable:false})
    datetime!: Date | string;

    @Field(() => Float, {nullable:true})
    avgValue?: number;

    @Field(() => Float, {nullable:true})
    minValue?: number;

    @Field(() => Float, {nullable:true})
    maxValue?: number;

    @Field(() => Float, {nullable:true})
    totalValue?: number;

    @Field(() => String, {nullable:false})
    unit!: string;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => ResourceMetricsHourlyCountAggregate, {nullable:true})
    _count?: ResourceMetricsHourlyCountAggregate;

    @Field(() => ResourceMetricsHourlyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsHourlyAvgAggregate;

    @Field(() => ResourceMetricsHourlySumAggregate, {nullable:true})
    _sum?: ResourceMetricsHourlySumAggregate;

    @Field(() => ResourceMetricsHourlyMinAggregate, {nullable:true})
    _min?: ResourceMetricsHourlyMinAggregate;

    @Field(() => ResourceMetricsHourlyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsHourlyMaxAggregate;
}
