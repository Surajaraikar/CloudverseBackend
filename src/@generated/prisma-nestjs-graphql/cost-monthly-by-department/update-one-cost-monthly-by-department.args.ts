import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentUpdateInput } from './cost-monthly-by-department-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentUpdateInput)
    data!: CostMonthlyByDepartmentUpdateInput;

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;
}
