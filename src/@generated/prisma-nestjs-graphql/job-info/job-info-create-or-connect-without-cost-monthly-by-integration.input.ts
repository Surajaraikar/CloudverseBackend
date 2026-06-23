import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByIntegrationInput } from './job-info-create-without-cost-monthly-by-integration.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput)
    create!: JobInfoCreateWithoutCostMonthlyByIntegrationInput;
}
