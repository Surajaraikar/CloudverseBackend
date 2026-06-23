import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyCountAggregate } from './cost-monthly-count-aggregate.output';
import { CostMonthlyAvgAggregate } from './cost-monthly-avg-aggregate.output';
import { CostMonthlySumAggregate } from './cost-monthly-sum-aggregate.output';
import { CostMonthlyMinAggregate } from './cost-monthly-min-aggregate.output';
import { CostMonthlyMaxAggregate } from './cost-monthly-max-aggregate.output';

@ObjectType()
export class CostMonthlyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    cloudId!: string;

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

    @Field(() => CostMonthlyCountAggregate, {nullable:true})
    _count?: CostMonthlyCountAggregate;

    @Field(() => CostMonthlyAvgAggregate, {nullable:true})
    _avg?: CostMonthlyAvgAggregate;

    @Field(() => CostMonthlySumAggregate, {nullable:true})
    _sum?: CostMonthlySumAggregate;

    @Field(() => CostMonthlyMinAggregate, {nullable:true})
    _min?: CostMonthlyMinAggregate;

    @Field(() => CostMonthlyMaxAggregate, {nullable:true})
    _max?: CostMonthlyMaxAggregate;
}
