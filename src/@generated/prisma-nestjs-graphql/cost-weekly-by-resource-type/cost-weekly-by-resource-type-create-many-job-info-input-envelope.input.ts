import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCreateManyJobInfoInput } from './cost-weekly-by-resource-type-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope {

    @Field(() => [CostWeeklyByResourceTypeCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateManyJobInfoInput)
    data!: Array<CostWeeklyByResourceTypeCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
