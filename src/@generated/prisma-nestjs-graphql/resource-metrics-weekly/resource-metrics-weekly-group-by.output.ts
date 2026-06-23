import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCountAggregate } from './resource-metrics-weekly-count-aggregate.output';
import { ResourceMetricsWeeklyAvgAggregate } from './resource-metrics-weekly-avg-aggregate.output';
import { ResourceMetricsWeeklySumAggregate } from './resource-metrics-weekly-sum-aggregate.output';
import { ResourceMetricsWeeklyMinAggregate } from './resource-metrics-weekly-min-aggregate.output';
import { ResourceMetricsWeeklyMaxAggregate } from './resource-metrics-weekly-max-aggregate.output';

@ObjectType()
export class ResourceMetricsWeeklyGroupBy {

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

    @Field(() => ResourceMetricsWeeklyCountAggregate, {nullable:true})
    _count?: ResourceMetricsWeeklyCountAggregate;

    @Field(() => ResourceMetricsWeeklyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsWeeklyAvgAggregate;

    @Field(() => ResourceMetricsWeeklySumAggregate, {nullable:true})
    _sum?: ResourceMetricsWeeklySumAggregate;

    @Field(() => ResourceMetricsWeeklyMinAggregate, {nullable:true})
    _min?: ResourceMetricsWeeklyMinAggregate;

    @Field(() => ResourceMetricsWeeklyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsWeeklyMaxAggregate;
}
