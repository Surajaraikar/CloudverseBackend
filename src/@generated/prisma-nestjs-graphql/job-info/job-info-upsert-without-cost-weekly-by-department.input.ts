import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostWeeklyByDepartmentInput } from './job-info-update-without-cost-weekly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByDepartmentInput } from './job-info-create-without-cost-weekly-by-department.input';

@InputType()
export class JobInfoUpsertWithoutCostWeeklyByDepartmentInput {

    @Field(() => JobInfoUpdateWithoutCostWeeklyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByDepartmentInput)
    update!: JobInfoUpdateWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput)
    create!: JobInfoCreateWithoutCostWeeklyByDepartmentInput;
}
