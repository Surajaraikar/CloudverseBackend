import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCountAggregate } from './resource-metrics-monthly-count-aggregate.output';
import { ResourceMetricsMonthlyAvgAggregate } from './resource-metrics-monthly-avg-aggregate.output';
import { ResourceMetricsMonthlySumAggregate } from './resource-metrics-monthly-sum-aggregate.output';
import { ResourceMetricsMonthlyMinAggregate } from './resource-metrics-monthly-min-aggregate.output';
import { ResourceMetricsMonthlyMaxAggregate } from './resource-metrics-monthly-max-aggregate.output';

@ObjectType()
export class ResourceMetricsMonthlyGroupBy {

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

    @Field(() => ResourceMetricsMonthlyCountAggregate, {nullable:true})
    _count?: ResourceMetricsMonthlyCountAggregate;

    @Field(() => ResourceMetricsMonthlyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsMonthlyAvgAggregate;

    @Field(() => ResourceMetricsMonthlySumAggregate, {nullable:true})
    _sum?: ResourceMetricsMonthlySumAggregate;

    @Field(() => ResourceMetricsMonthlyMinAggregate, {nullable:true})
    _min?: ResourceMetricsMonthlyMinAggregate;

    @Field(() => ResourceMetricsMonthlyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsMonthlyMaxAggregate;
}
