import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateManyRegionInput } from './resource-metrics-monthly-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceMetricsMonthlyCreateManyRegionInputEnvelope {

    @Field(() => [ResourceMetricsMonthlyCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateManyRegionInput)
    data!: Array<ResourceMetricsMonthlyCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
