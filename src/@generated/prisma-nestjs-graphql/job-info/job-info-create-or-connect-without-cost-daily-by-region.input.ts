import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByRegionInput } from './job-info-create-without-cost-daily-by-region.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostDailyByRegionInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostDailyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByRegionInput)
    create!: JobInfoCreateWithoutCostDailyByRegionInput;
}
