import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereInput } from './cost-monthly-by-integration-where.input';

@InputType()
export class CostMonthlyByIntegrationListRelationFilter {

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    every?: CostMonthlyByIntegrationWhereInput;

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    some?: CostMonthlyByIntegrationWhereInput;

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    none?: CostMonthlyByIntegrationWhereInput;
}
