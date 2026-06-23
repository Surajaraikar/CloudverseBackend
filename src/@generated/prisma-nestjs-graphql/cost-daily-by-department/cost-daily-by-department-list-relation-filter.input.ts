import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereInput } from './cost-daily-by-department-where.input';

@InputType()
export class CostDailyByDepartmentListRelationFilter {

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    every?: CostDailyByDepartmentWhereInput;

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    some?: CostDailyByDepartmentWhereInput;

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    none?: CostDailyByDepartmentWhereInput;
}
