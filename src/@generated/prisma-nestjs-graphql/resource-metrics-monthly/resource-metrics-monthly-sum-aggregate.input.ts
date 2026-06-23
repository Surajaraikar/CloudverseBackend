import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ResourceMetricsMonthlySumAggregateInput {

    @HideField()
    id?: true;

    @Field(() => Boolean, {nullable:true})
    avgValue?: true;

    @Field(() => Boolean, {nullable:true})
    minValue?: true;

    @Field(() => Boolean, {nullable:true})
    maxValue?: true;

    @Field(() => Boolean, {nullable:true})
    totalValue?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;
}
