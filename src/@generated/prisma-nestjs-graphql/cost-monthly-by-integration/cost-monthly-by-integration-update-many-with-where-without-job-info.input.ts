import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationScalarWhereInput } from './cost-monthly-by-integration-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationUpdateManyMutationInput } from './cost-monthly-by-integration-update-many-mutation.input';

@InputType()
export class CostMonthlyByIntegrationUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyByIntegrationScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationScalarWhereInput)
    where!: CostMonthlyByIntegrationScalarWhereInput;

    @Field(() => CostMonthlyByIntegrationUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationUpdateManyMutationInput)
    data!: CostMonthlyByIntegrationUpdateManyMutationInput;
}
