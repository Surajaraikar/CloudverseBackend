import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyByIntegrationCountAggregate } from './cost-monthly-by-integration-count-aggregate.output';
import { CostMonthlyByIntegrationAvgAggregate } from './cost-monthly-by-integration-avg-aggregate.output';
import { CostMonthlyByIntegrationSumAggregate } from './cost-monthly-by-integration-sum-aggregate.output';
import { CostMonthlyByIntegrationMinAggregate } from './cost-monthly-by-integration-min-aggregate.output';
import { CostMonthlyByIntegrationMaxAggregate } from './cost-monthly-by-integration-max-aggregate.output';

@ObjectType()
export class CostMonthlyByIntegrationGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    integrationId!: number;

    @Field(() => String, {nullable:false})
    integrationName!: string;

    @Field(() => String, {nullable:false})
    provider!: string;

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

    @Field(() => CostMonthlyByIntegrationCountAggregate, {nullable:true})
    _count?: CostMonthlyByIntegrationCountAggregate;

    @Field(() => CostMonthlyByIntegrationAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByIntegrationAvgAggregate;

    @Field(() => CostMonthlyByIntegrationSumAggregate, {nullable:true})
    _sum?: CostMonthlyByIntegrationSumAggregate;

    @Field(() => CostMonthlyByIntegrationMinAggregate, {nullable:true})
    _min?: CostMonthlyByIntegrationMinAggregate;

    @Field(() => CostMonthlyByIntegrationMaxAggregate, {nullable:true})
    _max?: CostMonthlyByIntegrationMaxAggregate;
}
