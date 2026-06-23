import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyByDepartmentInput } from './job-info-create-without-cost-daily-by-department.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyByDepartmentInput } from './job-info-create-or-connect-without-cost-daily-by-department.input';
import { JobInfoUpsertWithoutCostDailyByDepartmentInput } from './job-info-upsert-without-cost-daily-by-department.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostDailyByDepartmentInput } from './job-info-update-without-cost-daily-by-department.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostDailyByDepartmentNestedInput {

    @Field(() => JobInfoCreateWithoutCostDailyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyByDepartmentInput)
    create?: JobInfoCreateWithoutCostDailyByDepartmentInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyByDepartmentInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyByDepartmentInput;

    @Field(() => JobInfoUpsertWithoutCostDailyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostDailyByDepartmentInput)
    upsert?: JobInfoUpsertWithoutCostDailyByDepartmentInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostDailyByDepartmentInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostDailyByDepartmentInput)
    update?: JobInfoUpdateWithoutCostDailyByDepartmentInput;
}
