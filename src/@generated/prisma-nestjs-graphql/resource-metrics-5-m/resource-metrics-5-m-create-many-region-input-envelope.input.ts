import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateManyRegionInput } from './resource-metrics-5-m-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetrics5mCreateManyRegionInputEnvelope {

    @Field(() => [ResourceMetrics5mCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceMetrics5mCreateManyRegionInput)
    data!: Array<ResourceMetrics5mCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
