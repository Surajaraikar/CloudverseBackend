import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereInput } from './cost-weekly-by-department-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentOrderByWithRelationInput } from './cost-weekly-by-department-order-by-with-relation.input';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCountAggregateInput } from './cost-weekly-by-department-count-aggregate.input';
import { CostWeeklyByDepartmentAvgAggregateInput } from './cost-weekly-by-department-avg-aggregate.input';
import { CostWeeklyByDepartmentSumAggregateInput } from './cost-weekly-by-department-sum-aggregate.input';
import { CostWeeklyByDepartmentMinAggregateInput } from './cost-weekly-by-department-min-aggregate.input';
import { CostWeeklyByDepartmentMaxAggregateInput } from './cost-weekly-by-department-max-aggregate.input';

@ArgsType()
export class CostWeeklyByDepartmentAggregateArgs {

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereInput)
    where?: CostWeeklyByDepartmentWhereInput;

    @Field(() => [CostWeeklyByDepartmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByDepartmentOrderByWithRelationInput>;

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostWeeklyByDepartmentCountAggregateInput, {nullable:true})
    _count?: CostWeeklyByDepartmentCountAggregateInput;

    @Field(() => CostWeeklyByDepartmentAvgAggregateInput, {nullable:true})
    _avg?: CostWeeklyByDepartmentAvgAggregateInput;

    @Field(() => CostWeeklyByDepartmentSumAggregateInput, {nullable:true})
    _sum?: CostWeeklyByDepartmentSumAggregateInput;

    @Field(() => CostWeeklyByDepartmentMinAggregateInput, {nullable:true})
    _min?: CostWeeklyByDepartmentMinAggregateInput;

    @Field(() => CostWeeklyByDepartmentMaxAggregateInput, {nullable:true})
    _max?: CostWeeklyByDepartmentMaxAggregateInput;
}
