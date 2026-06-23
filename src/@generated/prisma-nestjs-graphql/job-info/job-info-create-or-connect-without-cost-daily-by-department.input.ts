import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByDepartmentInput } from './job-info-create-without-cost-daily-by-department.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostDailyByDepartmentInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostDailyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByDepartmentInput)
    create!: JobInfoCreateWithoutCostDailyByDepartmentInput;
}
