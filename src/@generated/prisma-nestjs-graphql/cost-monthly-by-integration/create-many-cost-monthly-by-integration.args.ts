import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCreateManyInput } from './cost-monthly-by-integration-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyByIntegrationArgs {

    @Field(() => [CostMonthlyByIntegrationCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateManyInput)
    data!: Array<CostMonthlyByIntegrationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
