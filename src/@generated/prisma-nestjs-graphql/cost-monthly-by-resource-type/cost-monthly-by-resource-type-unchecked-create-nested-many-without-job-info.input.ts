import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCreateWithoutJobInfoInput } from './cost-monthly-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-resource-type-create-or-connect-without-job-info.input';
import { CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-monthly-by-resource-type-create-many-job-info-input-envelope.input';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';

@InputType()
export class CostMonthlyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    connect?: Array<CostMonthlyByResourceTypeWhereUniqueInput>;
}
