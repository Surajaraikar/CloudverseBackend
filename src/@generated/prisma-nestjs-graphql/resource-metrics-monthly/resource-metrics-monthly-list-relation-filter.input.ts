import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereInput } from './resource-metrics-monthly-where.input';

@InputType()
export class ResourceMetricsMonthlyListRelationFilter {

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    every?: ResourceMetricsMonthlyWhereInput;

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    some?: ResourceMetricsMonthlyWhereInput;

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    none?: ResourceMetricsMonthlyWhereInput;
}
