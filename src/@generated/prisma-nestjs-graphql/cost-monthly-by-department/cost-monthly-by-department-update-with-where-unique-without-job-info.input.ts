import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentUpdateWithoutJobInfoInput } from './cost-monthly-by-department-update-without-job-info.input';

@InputType()
export class CostMonthlyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;

    @Field(() => CostMonthlyByDepartmentUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentUpdateWithoutJobInfoInput)
    data!: CostMonthlyByDepartmentUpdateWithoutJobInfoInput;
}
