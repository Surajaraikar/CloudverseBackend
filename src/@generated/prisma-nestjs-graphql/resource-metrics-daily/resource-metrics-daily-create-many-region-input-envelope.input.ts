import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateManyRegionInput } from './resource-metrics-daily-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsDailyCreateManyRegionInputEnvelope {

    @Field(() => [ResourceMetricsDailyCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceMetricsDailyCreateManyRegionInput)
    data!: Array<ResourceMetricsDailyCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
