import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCreateWithoutJobInfoInput } from './cost-daily-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-resource-type-create-or-connect-without-job-info.input';
import { CostDailyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-resource-type-upsert-with-where-unique-without-job-info.input';
import { CostDailyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-daily-by-resource-type-create-many-job-info-input-envelope.input';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { CostDailyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-resource-type-update-with-where-unique-without-job-info.input';
import { CostDailyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput } from './cost-daily-by-resource-type-update-many-with-where-without-job-info.input';
import { CostDailyByResourceTypeScalarWhereInput } from './cost-daily-by-resource-type-scalar-where.input';

@InputType()
export class CostDailyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostDailyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostDailyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostDailyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostDailyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostDailyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    set?: Array<CostDailyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostDailyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    disconnect?: Array<CostDailyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostDailyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    delete?: Array<CostDailyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostDailyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    connect?: Array<CostDailyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostDailyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostDailyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostDailyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostDailyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostDailyByResourceTypeScalarWhereInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeScalarWhereInput)
    deleteMany?: Array<CostDailyByResourceTypeScalarWhereInput>;
}
