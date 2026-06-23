import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereInput } from './resource-metrics-hourly-where.input';

@InputType()
export class ResourceMetricsHourlyListRelationFilter {

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    every?: ResourceMetricsHourlyWhereInput;

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    some?: ResourceMetricsHourlyWhereInput;

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    none?: ResourceMetricsHourlyWhereInput;
}
