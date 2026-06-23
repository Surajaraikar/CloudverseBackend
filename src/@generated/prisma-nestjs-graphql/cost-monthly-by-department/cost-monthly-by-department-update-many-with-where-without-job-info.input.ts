import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentScalarWhereInput } from './cost-monthly-by-department-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentUpdateManyMutationInput } from './cost-monthly-by-department-update-many-mutation.input';

@InputType()
export class CostMonthlyByDepartmentUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyByDepartmentScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentScalarWhereInput)
    where!: CostMonthlyByDepartmentScalarWhereInput;

    @Field(() => CostMonthlyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentUpdateManyMutationInput)
    data!: CostMonthlyByDepartmentUpdateManyMutationInput;
}
