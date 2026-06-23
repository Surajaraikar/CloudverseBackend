import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceDataState } from '../prisma/resource-data-state.enum';
import { Float } from '@nestjs/graphql';
import { ResourceDataCountAggregate } from './resource-data-count-aggregate.output';
import { ResourceDataAvgAggregate } from './resource-data-avg-aggregate.output';
import { ResourceDataSumAggregate } from './resource-data-sum-aggregate.output';
import { ResourceDataMinAggregate } from './resource-data-min-aggregate.output';
import { ResourceDataMaxAggregate } from './resource-data-max-aggregate.output';

@ObjectType()
export class ResourceDataGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => ResourceDataState, {nullable:false})
    resourceState!: keyof typeof ResourceDataState;

    @Field(() => Date, {nullable:true})
    resourceCreatedTime?: Date | string;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => String, {nullable:true})
    zoneId?: string;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Float, {nullable:true})
    accruedCost?: number;

    @Field(() => ResourceDataCountAggregate, {nullable:true})
    _count?: ResourceDataCountAggregate;

    @Field(() => ResourceDataAvgAggregate, {nullable:true})
    _avg?: ResourceDataAvgAggregate;

    @Field(() => ResourceDataSumAggregate, {nullable:true})
    _sum?: ResourceDataSumAggregate;

    @Field(() => ResourceDataMinAggregate, {nullable:true})
    _min?: ResourceDataMinAggregate;

    @Field(() => ResourceDataMaxAggregate, {nullable:true})
    _max?: ResourceDataMaxAggregate;
}
