import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByDepartmentInput } from './job-info-create-without-cost-weekly-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput } from './job-info-create-or-connect-without-cost-weekly-by-department.input';
import { JobInfoUpsertWithoutCostWeeklyByDepartmentInput } from './job-info-upsert-without-cost-weekly-by-department.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostWeeklyByDepartmentInput } from './job-info-update-without-cost-weekly-by-department.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostWeeklyByDepartmentNestedInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByDepartmentInput)
    create?: JobInfoCreateWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoUpsertWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostWeeklyByDepartmentInput)
    upsert?: JobInfoUpsertWithoutCostWeeklyByDepartmentInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostWeeklyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByDepartmentInput)
    update?: JobInfoUpdateWithoutCostWeeklyByDepartmentInput;
}
