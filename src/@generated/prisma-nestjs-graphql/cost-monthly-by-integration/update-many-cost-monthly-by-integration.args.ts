import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationUpdateManyMutationInput } from './cost-monthly-by-integration-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationWhereInput } from './cost-monthly-by-integration-where.input';

@ArgsType()
export class UpdateManyCostMonthlyByIntegrationArgs {

    @Field(() => CostMonthlyByIntegrationUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByIntegrationUpdateManyMutationInput)
    data!: CostMonthlyByIntegrationUpdateManyMutationInput;

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereInput)
    where?: CostMonthlyByIntegrationWhereInput;
}
