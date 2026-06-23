import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionUpdateWithoutJobInfoInput } from './cost-daily-by-region-update-without-job-info.input';

@InputType()
export class CostDailyByRegionUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;

    @Field(() => CostDailyByRegionUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateWithoutJobInfoInput)
    data!: CostDailyByRegionUpdateWithoutJobInfoInput;
}
