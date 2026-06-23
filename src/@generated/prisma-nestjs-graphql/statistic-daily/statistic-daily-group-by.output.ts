import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { StatisticalTypeEnum } from '../prisma/statistical-type.enum';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { Float } from '@nestjs/graphql';
import { StatisticDailyCountAggregate } from './statistic-daily-count-aggregate.output';
import { StatisticDailyAvgAggregate } from './statistic-daily-avg-aggregate.output';
import { StatisticDailySumAggregate } from './statistic-daily-sum-aggregate.output';
import { StatisticDailyMinAggregate } from './statistic-daily-min-aggregate.output';
import { StatisticDailyMaxAggregate } from './statistic-daily-max-aggregate.output';

@ObjectType()
export class StatisticDailyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Date, {nullable:false})
    date!: Date | string;

    @Field(() => StatisticalTypeEnum, {nullable:false})
    type!: keyof typeof StatisticalTypeEnum;

    @Field(() => CloudProvider, {nullable:false})
    provider!: keyof typeof CloudProvider;

    @Field(() => Float, {nullable:false})
    value!: number;

    @Field(() => String, {nullable:true})
    unit?: string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Int, {nullable:true})
    integrationId?: number;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => StatisticDailyCountAggregate, {nullable:true})
    _count?: StatisticDailyCountAggregate;

    @Field(() => StatisticDailyAvgAggregate, {nullable:true})
    _avg?: StatisticDailyAvgAggregate;

    @Field(() => StatisticDailySumAggregate, {nullable:true})
    _sum?: StatisticDailySumAggregate;

    @Field(() => StatisticDailyMinAggregate, {nullable:true})
    _min?: StatisticDailyMinAggregate;

    @Field(() => StatisticDailyMaxAggregate, {nullable:true})
    _max?: StatisticDailyMaxAggregate;
}
