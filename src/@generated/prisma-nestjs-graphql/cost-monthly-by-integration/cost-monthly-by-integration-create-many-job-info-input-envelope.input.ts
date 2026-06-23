import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCreateManyJobInfoInput } from './cost-monthly-by-integration-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyByIntegrationCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyByIntegrationCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyByIntegrationCreateManyJobInfoInput)
    data!: Array<CostMonthlyByIntegrationCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
