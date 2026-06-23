import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCreateWithoutJobInfoInput } from './cost-monthly-by-integration-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-integration-create-or-connect-without-job-info.input';
import { CostMonthlyByIntegrationUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-integration-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope } from './cost-monthly-by-integration-create-many-job-info-input-envelope.input';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { CostMonthlyByIntegrationUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-integration-update-with-where-unique-without-job-info.input';
import { CostMonthlyByIntegrationUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-by-integration-update-many-with-where-without-job-info.input';
import { CostMonthlyByIntegrationScalarWhereInput } from './cost-monthly-by-integration-scalar-where.input';

@InputType()
export class CostMonthlyByIntegrationUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyByIntegrationCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByIntegrationCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByIntegrationUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyByIntegrationUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    set?: Array<CostMonthlyByIntegrationWhereUniqueInput>;

    @Field(() => [CostMonthlyByIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    disconnect?: Array<CostMonthlyByIntegrationWhereUniqueInput>;

    @Field(() => [CostMonthlyByIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    delete?: Array<CostMonthlyByIntegrationWhereUniqueInput>;

    @Field(() => [CostMonthlyByIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    connect?: Array<CostMonthlyByIntegrationWhereUniqueInput>;

    @Field(() => [CostMonthlyByIntegrationUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyByIntegrationUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByIntegrationUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyByIntegrationUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByIntegrationScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationScalarWhereInput)
    deleteMany?: Array<CostMonthlyByIntegrationScalarWhereInput>;
}
