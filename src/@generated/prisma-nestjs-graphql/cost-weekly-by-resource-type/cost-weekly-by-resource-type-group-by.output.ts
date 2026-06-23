import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostWeeklyByResourceTypeCountAggregate } from './cost-weekly-by-resource-type-count-aggregate.output';
import { CostWeeklyByResourceTypeAvgAggregate } from './cost-weekly-by-resource-type-avg-aggregate.output';
import { CostWeeklyByResourceTypeSumAggregate } from './cost-weekly-by-resource-type-sum-aggregate.output';
import { CostWeeklyByResourceTypeMinAggregate } from './cost-weekly-by-resource-type-min-aggregate.output';
import { CostWeeklyByResourceTypeMaxAggregate } from './cost-weekly-by-resource-type-max-aggregate.output';

@ObjectType()
export class CostWeeklyByResourceTypeGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    resourceTypeName!: string;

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

    @Field(() => CostWeeklyByResourceTypeCountAggregate, {nullable:true})
    _count?: CostWeeklyByResourceTypeCountAggregate;

    @Field(() => CostWeeklyByResourceTypeAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByResourceTypeAvgAggregate;

    @Field(() => CostWeeklyByResourceTypeSumAggregate, {nullable:true})
    _sum?: CostWeeklyByResourceTypeSumAggregate;

    @Field(() => CostWeeklyByResourceTypeMinAggregate, {nullable:true})
    _min?: CostWeeklyByResourceTypeMinAggregate;

    @Field(() => CostWeeklyByResourceTypeMaxAggregate, {nullable:true})
    _max?: CostWeeklyByResourceTypeMaxAggregate;
}
