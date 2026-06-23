import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCreateInput } from './cost-monthly-by-integration-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationCreateInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateInput)
    @ValidateNested()
    data!: CostMonthlyByIntegrationCreateInput;
}
