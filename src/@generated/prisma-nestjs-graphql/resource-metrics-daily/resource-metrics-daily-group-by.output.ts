import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { ResourceMetricsDailyCountAggregate } from './resource-metrics-daily-count-aggregate.output';
import { ResourceMetricsDailyAvgAggregate } from './resource-metrics-daily-avg-aggregate.output';
import { ResourceMetricsDailySumAggregate } from './resource-metrics-daily-sum-aggregate.output';
import { ResourceMetricsDailyMinAggregate } from './resource-metrics-daily-min-aggregate.output';
import { ResourceMetricsDailyMaxAggregate } from './resource-metrics-daily-max-aggregate.output';

@ObjectType()
export class ResourceMetricsDailyGroupBy {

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

    @Field(() => ResourceMetricsDailyCountAggregate, {nullable:true})
    _count?: ResourceMetricsDailyCountAggregate;

    @Field(() => ResourceMetricsDailyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsDailyAvgAggregate;

    @Field(() => ResourceMetricsDailySumAggregate, {nullable:true})
    _sum?: ResourceMetricsDailySumAggregate;

    @Field(() => ResourceMetricsDailyMinAggregate, {nullable:true})
    _min?: ResourceMetricsDailyMinAggregate;

    @Field(() => ResourceMetricsDailyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsDailyMaxAggregate;
}
