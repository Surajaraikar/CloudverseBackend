import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class JobInfoCount {

    @Field(() => Int, {nullable:false})
    resourceData?: number;

    @Field(() => Int, {nullable:false})
    costDaily?: number;

    @Field(() => Int, {nullable:false})
    costDailyByRegion?: number;

    @Field(() => Int, {nullable:false})
    costDailyByZone?: number;

    @Field(() => Int, {nullable:false})
    costDailyByDepartment?: number;

    @Field(() => Int, {nullable:false})
    costWeekly?: number;

    @Field(() => Int, {nullable:false})
    costWeeklyByRegion?: number;

    @Field(() => Int, {nullable:false})
    costWeeklyByZone?: number;

    @Field(() => Int, {nullable:false})
    costWeeklyByDepartment?: number;

    @Field(() => Int, {nullable:false})
    costMonthly?: number;

    @Field(() => Int, {nullable:false})
    costMonthlyByRegion?: number;

    @Field(() => Int, {nullable:false})
    costMonthlyByZone?: number;

    @Field(() => Int, {nullable:false})
    costMonthlyByDepartment?: number;

    @Field(() => Int, {nullable:false})
    costMonthlyByIntegration?: number;

    @Field(() => Int, {nullable:false})
    costQuarterly?: number;

    @Field(() => Int, {nullable:false})
    CostMonthlyByResourceType?: number;

    @Field(() => Int, {nullable:false})
    CostWeeklyByResourceType?: number;

    @Field(() => Int, {nullable:false})
    CostDailyByResourceType?: number;

    @Field(() => Int, {nullable:false})
    recommendation?: number;

    @Field(() => Int, {nullable:false})
    recommenderInsight?: number;

    @Field(() => Int, {nullable:false})
    resourceMetrics5m?: number;

    @Field(() => Int, {nullable:false})
    ResourceMetricsDaily?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsHourly?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsWeekly?: number;

    @Field(() => Int, {nullable:false})
    resourceMetricsMonthly?: number;
}
