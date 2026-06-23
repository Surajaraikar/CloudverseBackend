import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostWeeklyByDepartmentCountAggregate } from './cost-weekly-by-department-count-aggregate.output';
import { CostWeeklyByDepartmentAvgAggregate } from './cost-weekly-by-department-avg-aggregate.output';
import { CostWeeklyByDepartmentSumAggregate } from './cost-weekly-by-department-sum-aggregate.output';
import { CostWeeklyByDepartmentMinAggregate } from './cost-weekly-by-department-min-aggregate.output';
import { CostWeeklyByDepartmentMaxAggregate } from './cost-weekly-by-department-max-aggregate.output';

@ObjectType()
export class CostWeeklyByDepartmentGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    department!: string;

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

    @Field(() => CostWeeklyByDepartmentCountAggregate, {nullable:true})
    _count?: CostWeeklyByDepartmentCountAggregate;

    @Field(() => CostWeeklyByDepartmentAvgAggregate, {nullable:true})
    _avg?: CostWeeklyByDepartmentAvgAggregate;

    @Field(() => CostWeeklyByDepartmentSumAggregate, {nullable:true})
    _sum?: CostWeeklyByDepartmentSumAggregate;

    @Field(() => CostWeeklyByDepartmentMinAggregate, {nullable:true})
    _min?: CostWeeklyByDepartmentMinAggregate;

    @Field(() => CostWeeklyByDepartmentMaxAggregate, {nullable:true})
    _max?: CostWeeklyByDepartmentMaxAggregate;
}
