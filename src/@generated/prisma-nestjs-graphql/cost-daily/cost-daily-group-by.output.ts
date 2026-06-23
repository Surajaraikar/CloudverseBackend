import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostDailyCountAggregate } from './cost-daily-count-aggregate.output';
import { CostDailyAvgAggregate } from './cost-daily-avg-aggregate.output';
import { CostDailySumAggregate } from './cost-daily-sum-aggregate.output';
import { CostDailyMinAggregate } from './cost-daily-min-aggregate.output';
import { CostDailyMaxAggregate } from './cost-daily-max-aggregate.output';

@ObjectType()
export class CostDailyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Date, {nullable:false})
    startDate!: Date | string;

    @Field(() => Date, {nullable:false})
    endDate!: Date | string;

    @Field(() => Float, {nullable:false})
    amount!: number;

    @Field(() => Float, {nullable:true})
    amountInUsd?: number;

    @Field(() => String, {nullable:true})
    currencyUnit?: string

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CostDailyCountAggregate, {nullable:true})
    _count?: CostDailyCountAggregate;

    @Field(() => CostDailyAvgAggregate, {nullable:true})
    _avg?: CostDailyAvgAggregate;

    @Field(() => CostDailySumAggregate, {nullable:true})
    _sum?: CostDailySumAggregate;

    @Field(() => CostDailyMinAggregate, {nullable:true})
    _min?: CostDailyMinAggregate;

    @Field(() => CostDailyMaxAggregate, {nullable:true})
    _max?: CostDailyMaxAggregate;
}
