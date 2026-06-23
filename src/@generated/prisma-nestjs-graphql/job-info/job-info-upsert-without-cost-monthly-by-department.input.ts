import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyByDepartmentInput } from './job-info-update-without-cost-monthly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByDepartmentInput } from './job-info-create-without-cost-monthly-by-department.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyByDepartmentInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByDepartmentInput)
    update!: JobInfoUpdateWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput)
    create!: JobInfoCreateWithoutCostMonthlyByDepartmentInput;
}
