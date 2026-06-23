import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionCreateWithoutJobInfoInput } from './cost-monthly-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-region-create-or-connect-without-job-info.input';
import { CostMonthlyByRegionCreateManyJobInfoInputEnvelope } from './cost-monthly-by-region-create-many-job-info-input-envelope.input';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';

@InputType()
export class CostMonthlyByRegionUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    connect?: Array<CostMonthlyByRegionWhereUniqueInput>;
}
