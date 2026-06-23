import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostDailyByZoneCountAggregate } from './cost-daily-by-zone-count-aggregate.output';
import { CostDailyByZoneAvgAggregate } from './cost-daily-by-zone-avg-aggregate.output';
import { CostDailyByZoneSumAggregate } from './cost-daily-by-zone-sum-aggregate.output';
import { CostDailyByZoneMinAggregate } from './cost-daily-by-zone-min-aggregate.output';
import { CostDailyByZoneMaxAggregate } from './cost-daily-by-zone-max-aggregate.output';

@ObjectType()
export class CostDailyByZoneGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    zoneId!: string;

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

    @Field(() => CostDailyByZoneCountAggregate, {nullable:true})
    _count?: CostDailyByZoneCountAggregate;

    @Field(() => CostDailyByZoneAvgAggregate, {nullable:true})
    _avg?: CostDailyByZoneAvgAggregate;

    @Field(() => CostDailyByZoneSumAggregate, {nullable:true})
    _sum?: CostDailyByZoneSumAggregate;

    @Field(() => CostDailyByZoneMinAggregate, {nullable:true})
    _min?: CostDailyByZoneMinAggregate;

    @Field(() => CostDailyByZoneMaxAggregate, {nullable:true})
    _max?: CostDailyByZoneMaxAggregate;
}
