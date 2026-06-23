import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByIntegrationInput } from './job-info-create-without-cost-monthly-by-integration.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput } from './job-info-create-or-connect-without-cost-monthly-by-integration.input';
import { JobInfoUpsertWithoutCostMonthlyByIntegrationInput } from './job-info-upsert-without-cost-monthly-by-integration.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyByIntegrationInput } from './job-info-update-without-cost-monthly-by-integration.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyByIntegrationNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByIntegrationInput)
    create?: JobInfoCreateWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyByIntegrationInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyByIntegrationInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyByIntegrationInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByIntegrationInput)
    update?: JobInfoUpdateWithoutCostMonthlyByIntegrationInput;
}
