import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereInput } from './cost-monthly-by-department-where.input';

@InputType()
export class CostMonthlyByDepartmentListRelationFilter {

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    every?: CostMonthlyByDepartmentWhereInput;

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    some?: CostMonthlyByDepartmentWhereInput;

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    none?: CostMonthlyByDepartmentWhereInput;
}
