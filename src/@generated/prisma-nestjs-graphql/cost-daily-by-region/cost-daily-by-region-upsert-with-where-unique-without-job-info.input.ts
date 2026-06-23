import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionUpdateWithoutJobInfoInput } from './cost-daily-by-region-update-without-job-info.input';
import { CostDailyByRegionCreateWithoutJobInfoInput } from './cost-daily-by-region-create-without-job-info.input';

@InputType()
export class CostDailyByRegionUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;

    @Field(() => CostDailyByRegionUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateWithoutJobInfoInput)
    update!: CostDailyByRegionUpdateWithoutJobInfoInput;

    @Field(() => CostDailyByRegionCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByRegionCreateWithoutJobInfoInput)
    create!: CostDailyByRegionCreateWithoutJobInfoInput;
}
