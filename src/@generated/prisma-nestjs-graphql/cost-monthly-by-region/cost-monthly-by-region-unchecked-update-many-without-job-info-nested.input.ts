import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionCreateWithoutJobInfoInput } from './cost-monthly-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-region-create-or-connect-without-job-info.input';
import { CostMonthlyByRegionUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-region-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyByRegionCreateManyJobInfoInputEnvelope } from './cost-monthly-by-region-create-many-job-info-input-envelope.input';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { CostMonthlyByRegionUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-region-update-with-where-unique-without-job-info.input';
import { CostMonthlyByRegionUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-by-region-update-many-with-where-without-job-info.input';
import { CostMonthlyByRegionScalarWhereInput } from './cost-monthly-by-region-scalar-where.input';

@InputType()
export class CostMonthlyByRegionUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByRegionUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyByRegionUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    set?: Array<CostMonthlyByRegionWhereUniqueInput>;

    @Field(() => [CostMonthlyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    disconnect?: Array<CostMonthlyByRegionWhereUniqueInput>;

    @Field(() => [CostMonthlyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    delete?: Array<CostMonthlyByRegionWhereUniqueInput>;

    @Field(() => [CostMonthlyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    connect?: Array<CostMonthlyByRegionWhereUniqueInput>;

    @Field(() => [CostMonthlyByRegionUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyByRegionUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByRegionUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyByRegionUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByRegionScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyByRegionScalarWhereInput)
    deleteMany?: Array<CostMonthlyByRegionScalarWhereInput>;
}
