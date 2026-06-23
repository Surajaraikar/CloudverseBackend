import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByDepartmentInput } from './job-info-create-without-cost-monthly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput } from './job-info-create-or-connect-without-cost-monthly-by-department.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyByDepartmentInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput)
    create?: JobInfoCreateWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
