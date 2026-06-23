import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateManyJobInfoInput } from './resource-metrics-hourly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsHourlyCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceMetricsHourlyCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateManyJobInfoInput)
    data!: Array<ResourceMetricsHourlyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
