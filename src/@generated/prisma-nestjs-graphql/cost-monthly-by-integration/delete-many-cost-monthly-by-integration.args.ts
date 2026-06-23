import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereInput } from './cost-monthly-by-integration-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereInput)
    where?: CostMonthlyByIntegrationWhereInput;
}
