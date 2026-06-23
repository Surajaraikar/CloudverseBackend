import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyByIntegrationInput } from './job-info-update-without-cost-monthly-by-integration.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByIntegrationInput } from './job-info-create-without-cost-monthly-by-integration.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyByIntegrationInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyByIntegrationInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByIntegrationInput)
    update!: JobInfoUpdateWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput)
    create!: JobInfoCreateWithoutCostMonthlyByIntegrationInput;
}
