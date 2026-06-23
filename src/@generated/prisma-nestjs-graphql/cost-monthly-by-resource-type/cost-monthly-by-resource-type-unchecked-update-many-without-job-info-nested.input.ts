import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCreateWithoutJobInfoInput } from './cost-monthly-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-resource-type-create-or-connect-without-job-info.input';
import { CostMonthlyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-resource-type-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-monthly-by-resource-type-create-many-job-info-input-envelope.input';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';
import { CostMonthlyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-resource-type-update-with-where-unique-without-job-info.input';
import { CostMonthlyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-by-resource-type-update-many-with-where-without-job-info.input';
import { CostMonthlyByResourceTypeScalarWhereInput } from './cost-monthly-by-resource-type-scalar-where.input';

@InputType()
export class CostMonthlyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    set?: Array<CostMonthlyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostMonthlyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    disconnect?: Array<CostMonthlyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostMonthlyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    delete?: Array<CostMonthlyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostMonthlyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    connect?: Array<CostMonthlyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostMonthlyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByResourceTypeScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyByResourceTypeScalarWhereInput)
    deleteMany?: Array<CostMonthlyByResourceTypeScalarWhereInput>;
}
