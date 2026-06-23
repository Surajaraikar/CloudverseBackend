import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionCreateWithoutJobInfoInput } from './cost-weekly-by-region-create-without-job-info.input';

@InputType()
export class CostWeeklyByRegionCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;

    @Field(() => CostWeeklyByRegionCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByRegionCreateWithoutJobInfoInput)
    create!: CostWeeklyByRegionCreateWithoutJobInfoInput;
}
