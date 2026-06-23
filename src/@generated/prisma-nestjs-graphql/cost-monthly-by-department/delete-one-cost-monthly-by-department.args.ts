import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteOneCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;
}
