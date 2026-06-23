import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostDailyByRegionCountAggregate } from './cost-daily-by-region-count-aggregate.output';
import { CostDailyByRegionAvgAggregate } from './cost-daily-by-region-avg-aggregate.output';
import { CostDailyByRegionSumAggregate } from './cost-daily-by-region-sum-aggregate.output';
import { CostDailyByRegionMinAggregate } from './cost-daily-by-region-min-aggregate.output';
import { CostDailyByRegionMaxAggregate } from './cost-daily-by-region-max-aggregate.output';

@ObjectType()
export class CostDailyByRegionGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    regionName!: string;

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
    currencyUnit?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CostDailyByRegionCountAggregate, {nullable:true})
    _count?: CostDailyByRegionCountAggregate;

    @Field(() => CostDailyByRegionAvgAggregate, {nullable:true})
    _avg?: CostDailyByRegionAvgAggregate;

    @Field(() => CostDailyByRegionSumAggregate, {nullable:true})
    _sum?: CostDailyByRegionSumAggregate;

    @Field(() => CostDailyByRegionMinAggregate, {nullable:true})
    _min?: CostDailyByRegionMinAggregate;

    @Field(() => CostDailyByRegionMaxAggregate, {nullable:true})
    _max?: CostDailyByRegionMaxAggregate;
}
