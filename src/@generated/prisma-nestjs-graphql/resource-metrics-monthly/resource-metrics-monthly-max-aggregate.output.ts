import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ResourceMetricsMonthlyMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => PerformanceMetricsTypeEnum, {nullable:true})
    type?: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => String, {nullable:true})
    cloudId?: string;

    @Field(() => Date, {nullable:true})
    datetime?: Date | string;

    @Field(() => Float, {nullable:true})
    avgValue?: number;

    @Field(() => Float, {nullable:true})
    minValue?: number;

    @Field(() => Float, {nullable:true})
    maxValue?: number;

    @Field(() => Float, {nullable:true})
    totalValue?: number;

    @Field(() => String, {nullable:true})
    unit?: string;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;
}
