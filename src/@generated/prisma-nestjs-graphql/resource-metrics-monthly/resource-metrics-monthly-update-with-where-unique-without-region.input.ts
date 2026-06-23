import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyUpdateWithoutRegionInput } from './resource-metrics-monthly-update-without-region.input';

@InputType()
export class ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => ResourceMetricsMonthlyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateWithoutRegionInput)
    data!: ResourceMetricsMonthlyUpdateWithoutRegionInput;
}
