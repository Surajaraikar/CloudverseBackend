import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentCreateWithoutJobInfoInput } from './cost-daily-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-department-create-or-connect-without-job-info.input';
import { CostDailyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-department-upsert-with-where-unique-without-job-info.input';
import { CostDailyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-daily-by-department-create-many-job-info-input-envelope.input';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { CostDailyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-department-update-with-where-unique-without-job-info.input';
import { CostDailyByDepartmentUpdateManyWithWhereWithoutJobInfoInput } from './cost-daily-by-department-update-many-with-where-without-job-info.input';
import { CostDailyByDepartmentScalarWhereInput } from './cost-daily-by-department-scalar-where.input';

@InputType()
export class CostDailyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostDailyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostDailyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostDailyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostDailyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostDailyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    set?: Array<CostDailyByDepartmentWhereUniqueInput>;

    @Field(() => [CostDailyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    disconnect?: Array<CostDailyByDepartmentWhereUniqueInput>;

    @Field(() => [CostDailyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    delete?: Array<CostDailyByDepartmentWhereUniqueInput>;

    @Field(() => [CostDailyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    connect?: Array<CostDailyByDepartmentWhereUniqueInput>;

    @Field(() => [CostDailyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostDailyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostDailyByDepartmentUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByDepartmentUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostDailyByDepartmentUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostDailyByDepartmentScalarWhereInput], {nullable:true})
    @Type(() => CostDailyByDepartmentScalarWhereInput)
    deleteMany?: Array<CostDailyByDepartmentScalarWhereInput>;
}
