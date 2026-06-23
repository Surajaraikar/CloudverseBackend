import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostDailyByResourceTypeInput } from './job-info-update-without-cost-daily-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByResourceTypeInput } from './job-info-create-without-cost-daily-by-resource-type.input';

@InputType()
export class JobInfoUpsertWithoutCostDailyByResourceTypeInput {

    @Field(() => JobInfoUpdateWithoutCostDailyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostDailyByResourceTypeInput)
    update!: JobInfoUpdateWithoutCostDailyByResourceTypeInput;

    @Field(() => JobInfoCreateWithoutCostDailyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostDailyByResourceTypeInput;
}
