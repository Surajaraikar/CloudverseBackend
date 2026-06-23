import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereUniqueInput } from '../cost-monthly-by-department/cost-monthly-by-department-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyByDepartmentOrThrowArgs {

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;
}
