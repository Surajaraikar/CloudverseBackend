import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationCreateInput } from './cost-monthly-by-integration-create.input';
import { CostMonthlyByIntegrationUpdateInput } from './cost-monthly-by-integration-update.input';

@ArgsType()
export class UpsertOneCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    where!: CostMonthlyByIntegrationWhereUniqueInput;

    @Field(() => CostMonthlyByIntegrationCreateInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateInput)
    create!: CostMonthlyByIntegrationCreateInput;

    @Field(() => CostMonthlyByIntegrationUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationUpdateInput)
    update!: CostMonthlyByIntegrationUpdateInput;
}
