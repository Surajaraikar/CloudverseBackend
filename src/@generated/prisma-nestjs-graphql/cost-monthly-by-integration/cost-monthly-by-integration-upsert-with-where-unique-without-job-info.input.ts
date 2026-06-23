import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationUpdateWithoutJobInfoInput } from './cost-monthly-by-integration-update-without-job-info.input';
import { CostMonthlyByIntegrationCreateWithoutJobInfoInput } from './cost-monthly-by-integration-create-without-job-info.input';

@InputType()
export class CostMonthlyByIntegrationUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    where!: CostMonthlyByIntegrationWhereUniqueInput;

    @Field(() => CostMonthlyByIntegrationUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationUpdateWithoutJobInfoInput)
    update!: CostMonthlyByIntegrationUpdateWithoutJobInfoInput;

    @Field(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput)
    create!: CostMonthlyByIntegrationCreateWithoutJobInfoInput;
}
