import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionCreateWithoutJobInfoInput } from './cost-weekly-by-region-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-region-create-or-connect-without-job-info.input';
import { CostWeeklyByRegionCreateManyJobInfoInputEnvelope } from './cost-weekly-by-region-create-many-job-info-input-envelope.input';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';

@InputType()
export class CostWeeklyByRegionUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostWeeklyByRegionCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByRegionCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostWeeklyByRegionCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByRegionCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByRegionCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByRegionWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    connect?: Array<CostWeeklyByRegionWhereUniqueInput>;
}
