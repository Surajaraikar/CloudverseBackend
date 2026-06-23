import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostDailyByDepartmentInput } from './job-info-update-without-cost-daily-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByDepartmentInput } from './job-info-create-without-cost-daily-by-department.input';

@InputType()
export class JobInfoUpsertWithoutCostDailyByDepartmentInput {

    @Field(() => JobInfoUpdateWithoutCostDailyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostDailyByDepartmentInput)
    update!: JobInfoUpdateWithoutCostDailyByDepartmentInput;

    @Field(() => JobInfoCreateWithoutCostDailyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByDepartmentInput)
    create!: JobInfoCreateWithoutCostDailyByDepartmentInput;
}
