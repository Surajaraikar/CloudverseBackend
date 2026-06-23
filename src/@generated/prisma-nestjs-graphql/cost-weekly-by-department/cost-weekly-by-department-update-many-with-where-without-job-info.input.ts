import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentScalarWhereInput } from './cost-weekly-by-department-scalar-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentUpdateManyMutationInput } from './cost-weekly-by-department-update-many-mutation.input';

@InputType()
export class CostWeeklyByDepartmentUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostWeeklyByDepartmentScalarWhereInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentScalarWhereInput)
    where!: CostWeeklyByDepartmentScalarWhereInput;

    @Field(() => CostWeeklyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateManyMutationInput)
    data!: CostWeeklyByDepartmentUpdateManyMutationInput;
}
