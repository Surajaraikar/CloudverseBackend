import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CostDailyByDepartmentCountAggregate } from './cost-daily-by-department-count-aggregate.output';
import { CostDailyByDepartmentAvgAggregate } from './cost-daily-by-department-avg-aggregate.output';
import { CostDailyByDepartmentSumAggregate } from './cost-daily-by-department-sum-aggregate.output';
import { CostDailyByDepartmentMinAggregate } from './cost-daily-by-department-min-aggregate.output';
import { CostDailyByDepartmentMaxAggregate } from './cost-daily-by-department-max-aggregate.output';

@ObjectType()
export class CostDailyByDepartmentGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    department!: string;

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

    @Field(() => CostDailyByDepartmentCountAggregate, {nullable:true})
    _count?: CostDailyByDepartmentCountAggregate;

    @Field(() => CostDailyByDepartmentAvgAggregate, {nullable:true})
    _avg?: CostDailyByDepartmentAvgAggregate;

    @Field(() => CostDailyByDepartmentSumAggregate, {nullable:true})
    _sum?: CostDailyByDepartmentSumAggregate;

    @Field(() => CostDailyByDepartmentMinAggregate, {nullable:true})
    _min?: CostDailyByDepartmentMinAggregate;

    @Field(() => CostDailyByDepartmentMaxAggregate, {nullable:true})
    _max?: CostDailyByDepartmentMaxAggregate;
}
