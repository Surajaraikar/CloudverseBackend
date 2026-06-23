import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentCreateInput } from './cost-monthly-by-department-create.input';
import { CostMonthlyByDepartmentUpdateInput } from './cost-monthly-by-department-update.input';

@ArgsType()
export class UpsertOneCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;

    @Field(() => CostMonthlyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentCreateInput)
    create!: CostMonthlyByDepartmentCreateInput;

    @Field(() => CostMonthlyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentUpdateInput)
    update!: CostMonthlyByDepartmentUpdateInput;
}
