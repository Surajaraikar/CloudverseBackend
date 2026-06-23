import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByDepartmentInput } from './job-info-create-without-cost-weekly-by-department.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput)
    create!: JobInfoCreateWithoutCostWeeklyByDepartmentInput;
}
