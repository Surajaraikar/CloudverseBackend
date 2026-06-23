import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereInput } from './resource-metrics-weekly-where.input';

@InputType()
export class ResourceMetricsWeeklyListRelationFilter {

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    every?: ResourceMetricsWeeklyWhereInput;

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    some?: ResourceMetricsWeeklyWhereInput;

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    none?: ResourceMetricsWeeklyWhereInput;
}
