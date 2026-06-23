import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostWeeklyByZoneCountAggregate } from './cost-weekly-by-zone-count-aggregate.output';
import { CostWeeklyByZoneAvgAggregate } from './cost-weekly-by-zone-avg-aggregate.output';
import { CostWeeklyByZoneSumAggregate } from './cost-weekly-by-zone-sum-aggregate.output';
import { CostWeeklyByZoneMinAggregate } from './cost-weekly-by-zone-min-aggregate.output';
import { CostWeeklyByZoneMaxAggregate } from './cost-weekly-by-zone-max-aggregate.output';

@ObjectType()
export class CostWeeklyByZoneGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    zoneId!: string;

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

    @Field(() => CostWeeklyByZoneCountAggregate, {nullable:true})
    _count?: CostWeeklyByZoneCountAggregate;

    @Field(() => CostWeeklyByZoneAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByZoneAvgAggregate;

    @Field(() => CostWeeklyByZoneSumAggregate, {nullable:true})
    _sum?: CostWeeklyByZoneSumAggregate;

    @Field(() => CostWeeklyByZoneMinAggregate, {nullable:true})
    _min?: CostWeeklyByZoneMinAggregate;

    @Field(() => CostWeeklyByZoneMaxAggregate, {nullable:true})
    _max?: CostWeeklyByZoneMaxAggregate;
}
