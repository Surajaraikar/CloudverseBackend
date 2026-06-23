import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostDailyByDepartmentCountAggregate } from './cost-daily-by-department-count-aggregate.output';
import { CostDailyByDepartmentAvgAggregate } from './cost-daily-by-department-avg-aggregate.output';
import { CostDailyByDepartmentSumAggregate } from './cost-daily-by-department-sum-aggregate.output';
import { CostDailyByDepartmentMinAggregate } from './cost-daily-by-department-min-aggregate.output';
import { CostDailyByDepartmentMaxAggregate } from './cost-daily-by-department-max-aggregate.output';

@ObjectType()
export class AggregateCostDailyByDepartment {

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
