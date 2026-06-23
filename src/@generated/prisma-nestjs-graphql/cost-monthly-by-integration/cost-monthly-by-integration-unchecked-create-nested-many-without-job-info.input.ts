import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCreateWithoutJobInfoInput } from './cost-monthly-by-integration-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-integration-create-or-connect-without-job-info.input';
import { CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope } from './cost-monthly-by-integration-create-many-job-info-input-envelope.input';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';

@InputType()
export class CostMonthlyByIntegrationUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyByIntegrationCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByIntegrationCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    connect?: Array<CostMonthlyByIntegrationWhereUniqueInput>;
}
