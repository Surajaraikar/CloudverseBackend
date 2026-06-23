import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneCreateManyJobInfoInput } from './cost-monthly-by-zone-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyByZoneCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyByZoneCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyByZoneCreateManyJobInfoInput)
    data!: Array<CostMonthlyByZoneCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
