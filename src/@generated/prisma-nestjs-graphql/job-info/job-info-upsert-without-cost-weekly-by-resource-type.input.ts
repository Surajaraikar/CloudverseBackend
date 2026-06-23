import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostWeeklyByResourceTypeInput } from './job-info-update-without-cost-weekly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByResourceTypeInput } from './job-info-create-without-cost-weekly-by-resource-type.input';

@InputType()
export class JobInfoUpsertWithoutCostWeeklyByResourceTypeInput {

    @Field(() => JobInfoUpdateWithoutCostWeeklyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByResourceTypeInput)
    update!: JobInfoUpdateWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostWeeklyByResourceTypeInput;
}
