import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostDailyByResourceTypeCountAggregate } from './cost-daily-by-resource-type-count-aggregate.output';
import { CostDailyByResourceTypeAvgAggregate } from './cost-daily-by-resource-type-avg-aggregate.output';
import { CostDailyByResourceTypeSumAggregate } from './cost-daily-by-resource-type-sum-aggregate.output';
import { CostDailyByResourceTypeMinAggregate } from './cost-daily-by-resource-type-min-aggregate.output';
import { CostDailyByResourceTypeMaxAggregate } from './cost-daily-by-resource-type-max-aggregate.output';

@ObjectType()
export class CostDailyByResourceTypeGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    resourceTypeName!: string;

    @Field(() => Date, {nullable:false})
    startDate!: Date | string;

    @Field(() => Date, {nullable:false})
    endDate!: Date | string;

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

    @Field(() => CostDailyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostDailyByResourceTypeCountAggregate;

    @Field(() => CostDailyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostDailyByResourceTypeAvgAggregate;

    @Field(() => CostDailyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostDailyByResourceTypeSumAggregate;

    @Field(() => CostDailyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostDailyByResourceTypeMinAggregate;

    @Field(() => CostDailyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostDailyByResourceTypeMaxAggregate;
}
