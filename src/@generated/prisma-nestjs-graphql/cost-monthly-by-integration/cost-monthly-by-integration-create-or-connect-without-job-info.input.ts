import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationCreateWithoutJobInfoInput } from './cost-monthly-by-integration-create-without-job-info.input';

@InputType()
export class CostMonthlyByIntegrationCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    where!: CostMonthlyByIntegrationWhereUniqueInput;

    @Field(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateWithoutJobInfoInput)
    create!: CostMonthlyByIntegrationCreateWithoutJobInfoInput;
}
