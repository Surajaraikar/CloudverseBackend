import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereInput } from './resource-metrics-daily-where.input';

@InputType()
export class ResourceMetricsDailyListRelationFilter {

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    every?: ResourceMetricsDailyWhereInput;

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    some?: ResourceMetricsDailyWhereInput;

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    none?: ResourceMetricsDailyWhereInput;
}
