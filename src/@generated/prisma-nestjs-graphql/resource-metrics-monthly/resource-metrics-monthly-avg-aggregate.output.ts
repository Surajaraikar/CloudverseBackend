import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ResourceMetricsMonthlyAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    avgValue?: number;

    @Field(() => Float, {nullable:true})
    minValue?: number;

    @Field(() => Float, {nullable:true})
    maxValue?: number;

    @Field(() => Float, {nullable:true})
    totalValue?: number;

    @Field(() => Float, {nullable:true})
    jobInfoId?: number;
}
