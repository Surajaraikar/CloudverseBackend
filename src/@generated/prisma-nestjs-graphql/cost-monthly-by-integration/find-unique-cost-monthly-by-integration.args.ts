import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationWhereUniqueInput)
    where!: CostMonthlyByIntegrationWhereUniqueInput;
}
