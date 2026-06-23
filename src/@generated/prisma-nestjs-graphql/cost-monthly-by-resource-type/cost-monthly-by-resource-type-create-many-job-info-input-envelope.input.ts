import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCreateManyJobInfoInput } from './cost-monthly-by-resource-type-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyByResourceTypeCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyByResourceTypeCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyByResourceTypeCreateManyJobInfoInput)
    data!: Array<CostMonthlyByResourceTypeCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
