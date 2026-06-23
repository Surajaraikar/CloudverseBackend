import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostWeeklyCountAggregate } from './cost-weekly-count-aggregate.output';
import { CostWeeklyAvgAggregate } from './cost-weekly-avg-aggregate.output';
import { CostWeeklySumAggregate } from './cost-weekly-sum-aggregate.output';
import { CostWeeklyMinAggregate } from './cost-weekly-min-aggregate.output';
import { CostWeeklyMaxAggregate } from './cost-weekly-max-aggregate.output';

@ObjectType()
export class CostWeeklyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Int, {nullable:false})
    weekOfYear!: number;

    @Field(() => Int, {nullable:false})
    year!: number;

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

    @Field(() => CostWeeklyCountAggregate, {nullable:true})
    _count?: CostWeeklyCountAggregate;

    @Field(() => CostWeeklyAvgAggregate, {nullable:true})
    _avg?: CostWeeklyAvgAggregate;

    @Field(() => CostWeeklySumAggregate, {nullable:true})
    _sum?: CostWeeklySumAggregate;

    @Field(() => CostWeeklyMinAggregate, {nullable:true})
    _min?: CostWeeklyMinAggregate;

    @Field(() => CostWeeklyMaxAggregate, {nullable:true})
    _max?: CostWeeklyMaxAggregate;
}
