import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionCreateWithoutJobInfoInput } from './cost-daily-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-region-create-or-connect-without-job-info.input';
import { CostDailyByRegionUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-region-upsert-with-where-unique-without-job-info.input';
import { CostDailyByRegionCreateManyJobInfoInputEnvelope } from './cost-daily-by-region-create-many-job-info-input-envelope.input';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { CostDailyByRegionUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-region-update-with-where-unique-without-job-info.input';
import { CostDailyByRegionUpdateManyWithWhereWithoutJobInfoInput } from './cost-daily-by-region-update-many-with-where-without-job-info.input';
import { CostDailyByRegionScalarWhereInput } from './cost-daily-by-region-scalar-where.input';

@InputType()
export class CostDailyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostDailyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostDailyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostDailyByRegionUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostDailyByRegionUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostDailyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    set?: Array<CostDailyByRegionWhereUniqueInput>;

    @Field(() => [CostDailyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    disconnect?: Array<CostDailyByRegionWhereUniqueInput>;

    @Field(() => [CostDailyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    delete?: Array<CostDailyByRegionWhereUniqueInput>;

    @Field(() => [CostDailyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    connect?: Array<CostDailyByRegionWhereUniqueInput>;

    @Field(() => [CostDailyByRegionUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostDailyByRegionUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostDailyByRegionUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostDailyByRegionUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostDailyByRegionScalarWhereInput], {nullable:true})
    @Type(() => CostDailyByRegionScalarWhereInput)
    deleteMany?: Array<CostDailyByRegionScalarWhereInput>;
}
