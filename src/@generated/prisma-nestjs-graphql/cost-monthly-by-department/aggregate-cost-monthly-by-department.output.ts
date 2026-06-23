import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCountAggregate } from './cost-monthly-by-department-count-aggregate.output';
import { CostMonthlyByDepartmentAvgAggregate } from './cost-monthly-by-department-avg-aggregate.output';
import { CostMonthlyByDepartmentSumAggregate } from './cost-monthly-by-department-sum-aggregate.output';
import { CostMonthlyByDepartmentMinAggregate } from './cost-monthly-by-department-min-aggregate.output';
import { CostMonthlyByDepartmentMaxAggregate } from './cost-monthly-by-department-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthlyByDepartment {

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
