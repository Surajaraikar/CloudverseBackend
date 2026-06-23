import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { ResourceMetrics5mCountAggregate } from './resource-metrics-5-m-count-aggregate.output';
import { ResourceMetrics5mAvgAggregate } from './resource-metrics-5-m-avg-aggregate.output';
import { ResourceMetrics5mSumAggregate } from './resource-metrics-5-m-sum-aggregate.output';
import { ResourceMetrics5mMinAggregate } from './resource-metrics-5-m-min-aggregate.output';
import { ResourceMetrics5mMaxAggregate } from './resource-metrics-5-m-max-aggregate.output';

@ObjectType()
export class ResourceMetrics5mGroupBy {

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

    @Field(() => ResourceMetrics5mCountAggregate, {nullable:true})
    _count?: ResourceMetrics5mCountAggregate;

    @Field(() => ResourceMetrics5mAvgAggregate, {nullable:true})
    _avg?: ResourceMetrics5mAvgAggregate;

    @Field(() => ResourceMetrics5mSumAggregate, {nullable:true})
    _sum?: ResourceMetrics5mSumAggregate;

    @Field(() => ResourceMetrics5mMinAggregate, {nullable:true})
    _min?: ResourceMetrics5mMinAggregate;

    @Field(() => ResourceMetrics5mMaxAggregate, {nullable:true})
    _max?: ResourceMetrics5mMaxAggregate;
}
