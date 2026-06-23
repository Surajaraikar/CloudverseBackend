import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyByRegionCountAggregate } from './cost-monthly-by-region-count-aggregate.output';
import { CostMonthlyByRegionAvgAggregate } from './cost-monthly-by-region-avg-aggregate.output';
import { CostMonthlyByRegionSumAggregate } from './cost-monthly-by-region-sum-aggregate.output';
import { CostMonthlyByRegionMinAggregate } from './cost-monthly-by-region-min-aggregate.output';
import { CostMonthlyByRegionMaxAggregate } from './cost-monthly-by-region-max-aggregate.output';

@ObjectType()
export class CostMonthlyByRegionGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    regionName!: string;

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

    @Field(() => CostMonthlyByRegionCountAggregate, {nullable:true})
    _count?: CostMonthlyByRegionCountAggregate;

    @Field(() => CostMonthlyByRegionAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByRegionAvgAggregate;

    @Field(() => CostMonthlyByRegionSumAggregate, {nullable:true})
    _sum?: CostMonthlyByRegionSumAggregate;

    @Field(() => CostMonthlyByRegionMinAggregate, {nullable:true})
    _min?: CostMonthlyByRegionMinAggregate;

    @Field(() => CostMonthlyByRegionMaxAggregate, {nullable:true})
    _max?: CostMonthlyByRegionMaxAggregate;
}
