import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneCreateManyJobInfoInput } from './cost-daily-by-zone-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostDailyByZoneCreateManyJobInfoInputEnvelope {

    @Field(() => [CostDailyByZoneCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostDailyByZoneCreateManyJobInfoInput)
    data!: Array<CostDailyByZoneCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
