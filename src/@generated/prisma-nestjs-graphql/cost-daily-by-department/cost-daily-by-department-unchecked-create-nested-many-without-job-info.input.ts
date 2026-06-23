import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentCreateWithoutJobInfoInput } from './cost-daily-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-department-create-or-connect-without-job-info.input';
import { CostDailyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-daily-by-department-create-many-job-info-input-envelope.input';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';

@InputType()
export class CostDailyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostDailyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostDailyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostDailyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    connect?: Array<CostDailyByDepartmentWhereUniqueInput>;
}
