import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereInput } from './cost-monthly-by-department-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereInput)
    where?: CostMonthlyByDepartmentWhereInput;
}
