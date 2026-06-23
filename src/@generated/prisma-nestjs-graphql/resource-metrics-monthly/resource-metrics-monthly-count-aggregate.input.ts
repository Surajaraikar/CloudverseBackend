import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ResourceMetricsMonthlyCountAggregateInput {

    @HideField()
    id?: true;

    @Field(() => Boolean, {nullable:true})
    label?: true;

    @Field(() => Boolean, {nullable:true})
    type?: true;

    @Field(() => Boolean, {nullable:true})
    cloudId?: true;

    @Field(() => Boolean, {nullable:true})
    datetime?: true;

    @Field(() => Boolean, {nullable:true})
    avgValue?: true;

    @Field(() => Boolean, {nullable:true})
    minValue?: true;

    @Field(() => Boolean, {nullable:true})
    maxValue?: true;

    @Field(() => Boolean, {nullable:true})
    totalValue?: true;

    @Field(() => Boolean, {nullable:true})
    unit?: true;

    @HideField()
    isDeleted?: true;

    @HideField()
    createdAt?: true;

    @HideField()
    updatedAt?: true;

    @HideField()
    regionId?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
