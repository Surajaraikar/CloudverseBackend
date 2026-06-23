import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCreateWithoutJobInfoInput } from './cost-weekly-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-department-create-or-connect-without-job-info.input';
import { CostWeeklyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-department-upsert-with-where-unique-without-job-info.input';
import { CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-weekly-by-department-create-many-job-info-input-envelope.input';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { CostWeeklyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-department-update-with-where-unique-without-job-info.input';
import { CostWeeklyByDepartmentUpdateManyWithWhereWithoutJobInfoInput } from './cost-weekly-by-department-update-many-with-where-without-job-info.input';
import { CostWeeklyByDepartmentScalarWhereInput } from './cost-weekly-by-department-scalar-where.input';

@InputType()
export class CostWeeklyByDepartmentUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostWeeklyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostWeeklyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    set?: Array<CostWeeklyByDepartmentWhereUniqueInput>;

    @Field(() => [CostWeeklyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    disconnect?: Array<CostWeeklyByDepartmentWhereUniqueInput>;

    @Field(() => [CostWeeklyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    delete?: Array<CostWeeklyByDepartmentWhereUniqueInput>;

    @Field(() => [CostWeeklyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    connect?: Array<CostWeeklyByDepartmentWhereUniqueInput>;

    @Field(() => [CostWeeklyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostWeeklyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByDepartmentUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostWeeklyByDepartmentUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByDepartmentScalarWhereInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentScalarWhereInput)
    deleteMany?: Array<CostWeeklyByDepartmentScalarWhereInput>;
}
