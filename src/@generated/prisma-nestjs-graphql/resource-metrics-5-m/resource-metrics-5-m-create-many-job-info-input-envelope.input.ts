import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateManyJobInfoInput } from './resource-metrics-5-m-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetrics5mCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceMetrics5mCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceMetrics5mCreateManyJobInfoInput)
    data!: Array<ResourceMetrics5mCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
