import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByDepartmentInput } from './job-info-create-without-cost-weekly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput } from './job-info-create-or-connect-without-cost-weekly-by-department.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostWeeklyByDepartmentInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput)
    create?: JobInfoCreateWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
