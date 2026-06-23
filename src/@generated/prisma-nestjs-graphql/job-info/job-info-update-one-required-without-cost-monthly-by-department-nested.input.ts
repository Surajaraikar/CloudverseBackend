import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByDepartmentInput } from './job-info-create-without-cost-monthly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput } from './job-info-create-or-connect-without-cost-monthly-by-department.input';
import { JobInfoUpsertWithoutCostMonthlyByDepartmentInput } from './job-info-upsert-without-cost-monthly-by-department.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyByDepartmentInput } from './job-info-update-without-cost-monthly-by-department.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyByDepartmentNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByDepartmentInput)
    create?: JobInfoCreateWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyByDepartmentInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyByDepartmentInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByDepartmentInput)
    update?: JobInfoUpdateWithoutCostMonthlyByDepartmentInput;
}
