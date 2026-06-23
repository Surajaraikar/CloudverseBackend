import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionCreateManyJobInfoInput } from './cost-daily-by-region-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostDailyByRegionCreateManyJobInfoInputEnvelope {

    @Field(() => [CostDailyByRegionCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostDailyByRegionCreateManyJobInfoInput)
    data!: Array<CostDailyByRegionCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
