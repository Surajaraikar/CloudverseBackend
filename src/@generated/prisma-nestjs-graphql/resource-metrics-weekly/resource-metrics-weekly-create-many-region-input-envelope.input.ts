import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateManyRegionInput } from './resource-metrics-weekly-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsWeeklyCreateManyRegionInputEnvelope {

    @Field(() => [ResourceMetricsWeeklyCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateManyRegionInput)
    data!: Array<ResourceMetricsWeeklyCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
