import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereInput } from './cost-weekly-by-department-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentOrderByWithAggregationInput } from './cost-weekly-by-department-order-by-with-aggregation.input';
import { CostWeeklyByDepartmentScalarFieldEnum } from './cost-weekly-by-department-scalar-field.enum';
import { CostWeeklyByDepartmentScalarWhereWithAggregatesInput } from './cost-weekly-by-department-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCountAggregateInput } from './cost-weekly-by-department-count-aggregate.input';
import { CostWeeklyByDepartmentAvgAggregateInput } from './cost-weekly-by-department-avg-aggregate.input';
import { CostWeeklyByDepartmentSumAggregateInput } from './cost-weekly-by-department-sum-aggregate.input';
import { CostWeeklyByDepartmentMinAggregateInput } from './cost-weekly-by-department-min-aggregate.input';
import { CostWeeklyByDepartmentMaxAggregateInput } from './cost-weekly-by-department-max-aggregate.input';

@ArgsType()
export class CostWeeklyByDepartmentGroupByArgs {

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereInput)
    where?: CostWeeklyByDepartmentWhereInput;

    @Field(() => [CostWeeklyByDepartmentOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByDepartmentOrderByWithAggregationInput>;

    @Field(() => [CostWeeklyByDepartmentScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostWeeklyByDepartmentScalarFieldEnum>;

    @Field(() => CostWeeklyByDepartmentScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostWeeklyByDepartmentScalarWhereWithAggregatesInput;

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
