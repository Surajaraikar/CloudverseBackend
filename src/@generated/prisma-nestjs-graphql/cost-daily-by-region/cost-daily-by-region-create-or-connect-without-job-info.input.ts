import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionCreateWithoutJobInfoInput } from './cost-daily-by-region-create-without-job-info.input';

@InputType()
export class CostDailyByRegionCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;

    @Field(() => CostDailyByRegionCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByRegionCreateWithoutJobInfoInput)
    create!: CostDailyByRegionCreateWithoutJobInfoInput;
}
