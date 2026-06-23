import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneCreateManyJobInfoInput } from './cost-weekly-by-zone-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostWeeklyByZoneCreateManyJobInfoInputEnvelope {

    @Field(() => [CostWeeklyByZoneCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostWeeklyByZoneCreateManyJobInfoInput)
    data!: Array<CostWeeklyByZoneCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
