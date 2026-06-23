import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentScalarWhereInput } from './cost-daily-by-department-scalar-where.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentUpdateManyMutationInput } from './cost-daily-by-department-update-many-mutation.input';

@InputType()
export class CostDailyByDepartmentUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostDailyByDepartmentScalarWhereInput, {nullable:false})
    @Type(() => CostDailyByDepartmentScalarWhereInput)
    where!: CostDailyByDepartmentScalarWhereInput;

    @Field(() => CostDailyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateManyMutationInput)
    data!: CostDailyByDepartmentUpdateManyMutationInput;
}
