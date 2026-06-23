import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCountAggregate } from './cost-weekly-by-department-count-aggregate.output';
import { CostWeeklyByDepartmentAvgAggregate } from './cost-weekly-by-department-avg-aggregate.output';
import { CostWeeklyByDepartmentSumAggregate } from './cost-weekly-by-department-sum-aggregate.output';
import { CostWeeklyByDepartmentMinAggregate } from './cost-weekly-by-department-min-aggregate.output';
import { CostWeeklyByDepartmentMaxAggregate } from './cost-weekly-by-department-max-aggregate.output';

@ObjectType()
export class AggregateCostWeeklyByDepartment {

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
