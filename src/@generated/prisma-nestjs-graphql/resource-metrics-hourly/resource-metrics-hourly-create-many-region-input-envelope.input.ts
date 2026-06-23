import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateManyRegionInput } from './resource-metrics-hourly-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsHourlyCreateManyRegionInputEnvelope {

    @Field(() => [ResourceMetricsHourlyCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateManyRegionInput)
    data!: Array<ResourceMetricsHourlyCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
