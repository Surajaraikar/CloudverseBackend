import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionCreateManyJobInfoInput } from './cost-monthly-by-region-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyByRegionCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyByRegionCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyByRegionCreateManyJobInfoInput)
    data!: Array<CostMonthlyByRegionCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
