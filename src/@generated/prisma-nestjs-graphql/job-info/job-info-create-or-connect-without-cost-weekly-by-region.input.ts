import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByRegionInput } from './job-info-create-without-cost-weekly-by-region.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByRegionInput)
    create!: JobInfoCreateWithoutCostWeeklyByRegionInput;
}
