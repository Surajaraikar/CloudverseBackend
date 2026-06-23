import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostWeeklyByRegionCountAggregate } from './cost-weekly-by-region-count-aggregate.output';
import { CostWeeklyByRegionAvgAggregate } from './cost-weekly-by-region-avg-aggregate.output';
import { CostWeeklyByRegionSumAggregate } from './cost-weekly-by-region-sum-aggregate.output';
import { CostWeeklyByRegionMinAggregate } from './cost-weekly-by-region-min-aggregate.output';
import { CostWeeklyByRegionMaxAggregate } from './cost-weekly-by-region-max-aggregate.output';

@ObjectType()
export class CostWeeklyByRegionGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    regionName!: string;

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

    @Field(() => CostWeeklyByRegionCountAggregate, {nullable:true})
    _count?: CostWeeklyByRegionCountAggregate;

    @Field(() => CostWeeklyByRegionAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByRegionAvgAggregate;

    @Field(() => CostWeeklyByRegionSumAggregate, {nullable:true})
    _sum?: CostWeeklyByRegionSumAggregate;

    @Field(() => CostWeeklyByRegionMinAggregate, {nullable:true})
    _min?: CostWeeklyByRegionMinAggregate;

    @Field(() => CostWeeklyByRegionMaxAggregate, {nullable:true})
    _max?: CostWeeklyByRegionMaxAggregate;
}
