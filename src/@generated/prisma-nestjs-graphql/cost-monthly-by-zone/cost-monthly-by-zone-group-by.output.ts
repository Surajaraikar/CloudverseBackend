import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyByZoneCountAggregate } from './cost-monthly-by-zone-count-aggregate.output';
import { CostMonthlyByZoneAvgAggregate } from './cost-monthly-by-zone-avg-aggregate.output';
import { CostMonthlyByZoneSumAggregate } from './cost-monthly-by-zone-sum-aggregate.output';
import { CostMonthlyByZoneMinAggregate } from './cost-monthly-by-zone-min-aggregate.output';
import { CostMonthlyByZoneMaxAggregate } from './cost-monthly-by-zone-max-aggregate.output';

@ObjectType()
export class CostMonthlyByZoneGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    zoneId!: string;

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

    @Field(() => CostMonthlyByZoneCountAggregate, {nullable:true})
    _count?: CostMonthlyByZoneCountAggregate;

    @Field(() => CostMonthlyByZoneAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByZoneAvgAggregate;

    @Field(() => CostMonthlyByZoneSumAggregate, {nullable:true})
    _sum?: CostMonthlyByZoneSumAggregate;

    @Field(() => CostMonthlyByZoneMinAggregate, {nullable:true})
    _min?: CostMonthlyByZoneMinAggregate;

    @Field(() => CostMonthlyByZoneMaxAggregate, {nullable:true})
    _max?: CostMonthlyByZoneMaxAggregate;
}
