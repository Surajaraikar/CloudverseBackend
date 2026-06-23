import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateManyJobInfoInput } from './resource-metrics-weekly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceMetricsWeeklyCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateManyJobInfoInput)
    data!: Array<ResourceMetricsWeeklyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
