import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByIntegrationInput } from './job-info-create-without-cost-monthly-by-integration.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput } from './job-info-create-or-connect-without-cost-monthly-by-integration.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyByIntegrationInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput)
    create?: JobInfoCreateWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
