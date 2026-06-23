import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateManyJobInfoInput } from './resource-metrics-monthly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceMetricsMonthlyCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateManyJobInfoInput)
    data!: Array<ResourceMetricsMonthlyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
