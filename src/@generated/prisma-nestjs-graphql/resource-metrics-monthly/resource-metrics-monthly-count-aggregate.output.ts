import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class ResourceMetricsMonthlyCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    label!: number;

    @Field(() => Int, {nullable:false})
    type!: number;

    @Field(() => Int, {nullable:false})
    cloudId!: number;

    @Field(() => Int, {nullable:false})
    datetime!: number;

    @Field(() => Int, {nullable:false})
    avgValue!: number;

    @Field(() => Int, {nullable:false})
    minValue!: number;

    @Field(() => Int, {nullable:false})
    maxValue!: number;

    @Field(() => Int, {nullable:false})
    totalValue!: number;

    @Field(() => Int, {nullable:false})
    unit!: number;

    @Field(() => Int, {nullable:false})
    isDeleted!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    regionId!: number;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
