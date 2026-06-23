import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereInput } from './cost-monthly-by-department-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentOrderByWithRelationInput } from './cost-monthly-by-department-order-by-with-relation.input';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCountAggregateInput } from './cost-monthly-by-department-count-aggregate.input';
import { CostMonthlyByDepartmentAvgAggregateInput } from './cost-monthly-by-department-avg-aggregate.input';
import { CostMonthlyByDepartmentSumAggregateInput } from './cost-monthly-by-department-sum-aggregate.input';
import { CostMonthlyByDepartmentMinAggregateInput } from './cost-monthly-by-department-min-aggregate.input';
import { CostMonthlyByDepartmentMaxAggregateInput } from './cost-monthly-by-department-max-aggregate.input';

@ArgsType()
export class CostMonthlyByDepartmentAggregateArgs {

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereInput)
    where?: CostMonthlyByDepartmentWhereInput;

    @Field(() => [CostMonthlyByDepartmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByDepartmentOrderByWithRelationInput>;

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByDepartmentWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyByDepartmentCountAggregateInput, {nullable:true})
    _count?: CostMonthlyByDepartmentCountAggregateInput;

    @Field(() => CostMonthlyByDepartmentAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyByDepartmentAvgAggregateInput;

    @Field(() => CostMonthlyByDepartmentSumAggregateInput, {nullable:true})
    _sum?: CostMonthlyByDepartmentSumAggregateInput;

    @Field(() => CostMonthlyByDepartmentMinAggregateInput, {nullable:true})
    _min?: CostMonthlyByDepartmentMinAggregateInput;

    @Field(() => CostMonthlyByDepartmentMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyByDepartmentMaxAggregateInput;
}
