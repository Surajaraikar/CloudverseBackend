import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionCreateWithoutJobInfoInput } from './cost-weekly-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-region-create-or-connect-without-job-info.input';
import { CostWeeklyByRegionUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-region-upsert-with-where-unique-without-job-info.input';
import { CostWeeklyByRegionCreateManyJobInfoInputEnvelope } from './cost-weekly-by-region-create-many-job-info-input-envelope.input';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';
import { CostWeeklyByRegionUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-region-update-with-where-unique-without-job-info.input';
import { CostWeeklyByRegionUpdateManyWithWhereWithoutJobInfoInput } from './cost-weekly-by-region-update-many-with-where-without-job-info.input';
import { CostWeeklyByRegionScalarWhereInput } from './cost-weekly-by-region-scalar-where.input';

@InputType()
export class CostWeeklyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostWeeklyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByRegionUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostWeeklyByRegionUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostWeeklyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    set?: Array<CostWeeklyByRegionWhereUniqueInput>;

    @Field(() => [CostWeeklyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    disconnect?: Array<CostWeeklyByRegionWhereUniqueInput>;

    @Field(() => [CostWeeklyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    delete?: Array<CostWeeklyByRegionWhereUniqueInput>;

    @Field(() => [CostWeeklyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    connect?: Array<CostWeeklyByRegionWhereUniqueInput>;

    @Field(() => [CostWeeklyByRegionUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostWeeklyByRegionUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByRegionUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostWeeklyByRegionUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByRegionScalarWhereInput], {nullable:true})
    @Type(() => CostWeeklyByRegionScalarWhereInput)
    deleteMany?: Array<CostWeeklyByRegionScalarWhereInput>;
}
