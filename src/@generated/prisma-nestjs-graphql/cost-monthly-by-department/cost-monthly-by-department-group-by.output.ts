import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostMonthlyByDepartmentCountAggregate } from './cost-monthly-by-department-count-aggregate.output';
import { CostMonthlyByDepartmentAvgAggregate } from './cost-monthly-by-department-avg-aggregate.output';
import { CostMonthlyByDepartmentSumAggregate } from './cost-monthly-by-department-sum-aggregate.output';
import { CostMonthlyByDepartmentMinAggregate } from './cost-monthly-by-department-min-aggregate.output';
import { CostMonthlyByDepartmentMaxAggregate } from './cost-monthly-by-department-max-aggregate.output';

@ObjectType()
export class CostMonthlyByDepartmentGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    department!: string;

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

    @Field(() => CostMonthlyByDepartmentCountAggregate, {nullable:true})
    _count?: CostMonthlyByDepartmentCountAggregate;

    @Field(() => CostMonthlyByDepartmentAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByDepartmentAvgAggregate;

    @Field(() => CostMonthlyByDepartmentSumAggregate, {nullable:true})
    _sum?: CostMonthlyByDepartmentSumAggregate;

    @Field(() => CostMonthlyByDepartmentMinAggregate, {nullable:true})
    _min?: CostMonthlyByDepartmentMinAggregate;

    @Field(() => CostMonthlyByDepartmentMaxAggregate, {nullable:true})
    _max?: CostMonthlyByDepartmentMaxAggregate;
}
