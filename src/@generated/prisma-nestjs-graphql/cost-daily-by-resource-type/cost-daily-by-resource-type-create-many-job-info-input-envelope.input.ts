import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCreateManyJobInfoInput } from './cost-daily-by-resource-type-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostDailyByResourceTypeCreateManyJobInfoInputEnvelope {

    @Field(() => [CostDailyByResourceTypeCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateManyJobInfoInput)
    data!: Array<CostDailyByResourceTypeCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
