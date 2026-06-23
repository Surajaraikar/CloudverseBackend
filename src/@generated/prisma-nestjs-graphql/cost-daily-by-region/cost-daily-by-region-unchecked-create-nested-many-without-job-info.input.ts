import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionCreateWithoutJobInfoInput } from './cost-daily-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-region-create-or-connect-without-job-info.input';
import { CostDailyByRegionCreateManyJobInfoInputEnvelope } from './cost-daily-by-region-create-many-job-info-input-envelope.input';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';

@InputType()
export class CostDailyByRegionUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostDailyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostDailyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostDailyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    connect?: Array<CostDailyByRegionWhereUniqueInput>;
}
