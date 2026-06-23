import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCreateWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-or-connect-without-job-info.input';
import { CostWeeklyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-resource-type-upsert-with-where-unique-without-job-info.input';
import { CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-weekly-by-resource-type-create-many-job-info-input-envelope.input';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { CostWeeklyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-resource-type-update-with-where-unique-without-job-info.input';
import { CostWeeklyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput } from './cost-weekly-by-resource-type-update-many-with-where-without-job-info.input';
import { CostWeeklyByResourceTypeScalarWhereInput } from './cost-weekly-by-resource-type-scalar-where.input';

@InputType()
export class CostWeeklyByResourceTypeUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostWeeklyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostWeeklyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    set?: Array<CostWeeklyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostWeeklyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    disconnect?: Array<CostWeeklyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostWeeklyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    delete?: Array<CostWeeklyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostWeeklyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    connect?: Array<CostWeeklyByResourceTypeWhereUniqueInput>;

    @Field(() => [CostWeeklyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostWeeklyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostWeeklyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByResourceTypeScalarWhereInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeScalarWhereInput)
    deleteMany?: Array<CostWeeklyByResourceTypeScalarWhereInput>;
}
