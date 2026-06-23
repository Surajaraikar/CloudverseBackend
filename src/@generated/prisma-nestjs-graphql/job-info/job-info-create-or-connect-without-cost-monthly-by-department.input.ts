import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByDepartmentInput } from './job-info-create-without-cost-monthly-by-department.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput)
    create!: JobInfoCreateWithoutCostMonthlyByDepartmentInput;
}
