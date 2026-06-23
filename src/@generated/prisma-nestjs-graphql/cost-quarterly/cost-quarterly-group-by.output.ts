import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostQuarterlyCountAggregate } from './cost-quarterly-count-aggregate.output';
import { CostQuarterlyAvgAggregate } from './cost-quarterly-avg-aggregate.output';
import { CostQuarterlySumAggregate } from './cost-quarterly-sum-aggregate.output';
import { CostQuarterlyMinAggregate } from './cost-quarterly-min-aggregate.output';
import { CostQuarterlyMaxAggregate } from './cost-quarterly-max-aggregate.output';

@ObjectType()
export class CostQuarterlyGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Int, {nullable:false})
    quarterOfYear!: number;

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

    @Field(() => CostQuarterlyCountAggregate, {nullable:true})
    _count?: CostQuarterlyCountAggregate;

    @Field(() => CostQuarterlyAvgAggregate, {nullable:true})
    _avg?: CostQuarterlyAvgAggregate;

    @Field(() => CostQuarterlySumAggregate, {nullable:true})
    _sum?: CostQuarterlySumAggregate;

    @Field(() => CostQuarterlyMinAggregate, {nullable:true})
    _min?: CostQuarterlyMinAggregate;

    @Field(() => CostQuarterlyMaxAggregate, {nullable:true})
    _max?: CostQuarterlyMaxAggregate;
}
