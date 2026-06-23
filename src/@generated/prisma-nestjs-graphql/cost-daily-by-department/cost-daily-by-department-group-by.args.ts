import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereInput } from './cost-daily-by-department-where.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentOrderByWithAggregationInput } from './cost-daily-by-department-order-by-with-aggregation.input';
import { CostDailyByDepartmentScalarFieldEnum } from './cost-daily-by-department-scalar-field.enum';
import { CostDailyByDepartmentScalarWhereWithAggregatesInput } from './cost-daily-by-department-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByDepartmentCountAggregateInput } from './cost-daily-by-department-count-aggregate.input';
import { CostDailyByDepartmentAvgAggregateInput } from './cost-daily-by-department-avg-aggregate.input';
import { CostDailyByDepartmentSumAggregateInput } from './cost-daily-by-department-sum-aggregate.input';
import { CostDailyByDepartmentMinAggregateInput } from './cost-daily-by-department-min-aggregate.input';
import { CostDailyByDepartmentMaxAggregateInput } from './cost-daily-by-department-max-aggregate.input';

@ArgsType()
export class CostDailyByDepartmentGroupByArgs {

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostDailyByDepartmentWhereInput)
    where?: CostDailyByDepartmentWhereInput;

    @Field(() => [CostDailyByDepartmentOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostDailyByDepartmentOrderByWithAggregationInput>;

    @Field(() => [CostDailyByDepartmentScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostDailyByDepartmentScalarFieldEnum>;

    @Field(() => CostDailyByDepartmentScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostDailyByDepartmentScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostDailyByDepartmentCountAggregateInput, {nullable:true})
    _count?: CostDailyByDepartmentCountAggregateInput;

    @Field(() => CostDailyByDepartmentAvgAggregateInput, {nullable:true})
    _avg?: CostDailyByDepartmentAvgAggregateInput;

    @Field(() => CostDailyByDepartmentSumAggregateInput, {nullable:true})
    _sum?: CostDailyByDepartmentSumAggregateInput;

    @Field(() => CostDailyByDepartmentMinAggregateInput, {nullable:true})
    _min?: CostDailyByDepartmentMinAggregateInput;

    @Field(() => CostDailyByDepartmentMaxAggregateInput, {nullable:true})
    _max?: CostDailyByDepartmentMaxAggregateInput;
}
