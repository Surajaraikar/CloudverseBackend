import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereInput } from './cost-weekly-by-department-where.input';

@InputType()
export class CostWeeklyByDepartmentListRelationFilter {

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    every?: CostWeeklyByDepartmentWhereInput;

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    some?: CostWeeklyByDepartmentWhereInput;

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    none?: CostWeeklyByDepartmentWhereInput;
}
