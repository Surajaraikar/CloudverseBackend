import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateWithoutRegionInput } from './resource-metrics-monthly-create-without-region.input';

@InputType()
export class ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => ResourceMetricsMonthlyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateWithoutRegionInput)
    create!: ResourceMetricsMonthlyCreateWithoutRegionInput;
}
