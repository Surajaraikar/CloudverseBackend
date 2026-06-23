import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentCreateWithoutJobInfoInput } from './cost-monthly-by-department-create-without-job-info.input';

@InputType()
export class CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    where!: CostMonthlyByDepartmentWhereUniqueInput;

    @Field(() => CostMonthlyByDepartmentCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentCreateWithoutJobInfoInput)
    create!: CostMonthlyByDepartmentCreateWithoutJobInfoInput;
}
