import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionCreateManyJobInfoInput } from './cost-weekly-by-region-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostWeeklyByRegionCreateManyJobInfoInputEnvelope {

    @Field(() => [CostWeeklyByRegionCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostWeeklyByRegionCreateManyJobInfoInput)
    data!: Array<CostWeeklyByRegionCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
