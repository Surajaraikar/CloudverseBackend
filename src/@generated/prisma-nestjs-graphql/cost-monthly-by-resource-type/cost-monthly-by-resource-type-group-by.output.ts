import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyByResourceTypeCountAggregate } from './cost-monthly-by-resource-type-count-aggregate.output';
import { CostMonthlyByResourceTypeAvgAggregate } from './cost-monthly-by-resource-type-avg-aggregate.output';
import { CostMonthlyByResourceTypeSumAggregate } from './cost-monthly-by-resource-type-sum-aggregate.output';
import { CostMonthlyByResourceTypeMinAggregate } from './cost-monthly-by-resource-type-min-aggregate.output';
import { CostMonthlyByResourceTypeMaxAggregate } from './cost-monthly-by-resource-type-max-aggregate.output';

@ObjectType()
export class CostMonthlyByResourceTypeGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    resourceTypeName!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Date, {nullable:false})
    date!: Date | string;

    @Field(() => Float, {nullable:false})
    amount!: number;

    @Field(() => Float, {nullable:true})
    amountInUsd?: number;

    @Field(() => String, {nullable:true})
    currencyUnit?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CostMonthlyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostMonthlyByResourceTypeCountAggregate;

    @Field(() => CostMonthlyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByResourceTypeAvgAggregate;

    @Field(() => CostMonthlyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostMonthlyByResourceTypeSumAggregate;

    @Field(() => CostMonthlyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostMonthlyByResourceTypeMinAggregate;

    @Field(() => CostMonthlyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostMonthlyByResourceTypeMaxAggregate;
}
