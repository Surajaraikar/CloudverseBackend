import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCreateWithoutJobInfoInput } from './cost-monthly-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-department-create-or-connect-without-job-info.input';
import { CostMonthlyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-department-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-monthly-by-department-create-many-job-info-input-envelope.input';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';
import { CostMonthlyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-department-update-with-where-unique-without-job-info.input';
import { CostMonthlyByDepartmentUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-by-department-update-many-with-where-without-job-info.input';
import { CostMonthlyByDepartmentScalarWhereInput } from './cost-monthly-by-department-scalar-where.input';

@InputType()
export class CostMonthlyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    set?: Array<CostMonthlyByDepartmentWhereUniqueInput>;

    @Field(() => [CostMonthlyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    disconnect?: Array<CostMonthlyByDepartmentWhereUniqueInput>;

    @Field(() => [CostMonthlyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    delete?: Array<CostMonthlyByDepartmentWhereUniqueInput>;

    @Field(() => [CostMonthlyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    connect?: Array<CostMonthlyByDepartmentWhereUniqueInput>;

    @Field(() => [CostMonthlyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByDepartmentUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyByDepartmentUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByDepartmentScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentScalarWhereInput)
    deleteMany?: Array<CostMonthlyByDepartmentScalarWhereInput>;
}
