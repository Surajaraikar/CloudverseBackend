import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionUpdateWithoutJobInfoInput } from './cost-weekly-by-region-update-without-job-info.input';
import { CostWeeklyByRegionCreateWithoutJobInfoInput } from './cost-weekly-by-region-create-without-job-info.input';

@InputType()
export class CostWeeklyByRegionUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;

    @Field(() => CostWeeklyByRegionUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByRegionUpdateWithoutJobInfoInput)
    update!: CostWeeklyByRegionUpdateWithoutJobInfoInput;

    @Field(() => CostWeeklyByRegionCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByRegionCreateWithoutJobInfoInput)
    create!: CostWeeklyByRegionCreateWithoutJobInfoInput;
}
