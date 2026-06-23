import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationUpdateInput } from './cost-monthly-by-integration-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationUpdateInput)
    data!: CostMonthlyByIntegrationUpdateInput;

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    where!: CostMonthlyByIntegrationWhereUniqueInput;
}
