import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class RegionMappingCount {

    @Field(() => Int, {nullable:false})
    resourceData?: number;

    @Field(() => Int, {nullable:false})
    Recommendation?: number;

    @Field(() => Int, {nullable:false})
    resourceMetrics5m?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsHourly?: number;

    @Field(() => Int, {nullable:false})
    ResourceMetricsDaily?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsWeekly?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsMonthly?: number;
}
