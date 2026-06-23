import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateManyJobInfoInput } from './resource-metrics-daily-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsDailyCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceMetricsDailyCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceMetricsDailyCreateManyJobInfoInput)
    data!: Array<ResourceMetricsDailyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
