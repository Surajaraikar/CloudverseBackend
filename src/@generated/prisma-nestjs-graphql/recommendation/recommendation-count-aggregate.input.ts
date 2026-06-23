import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class RecommendationCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    title?: true;

    @Field(() => Boolean, {nullable:true})
    description?: true;

    @Field(() => Boolean, {nullable:true})
    provider?: true;

    @Field(() => Boolean, {nullable:true})
    resourceDataId?: true;

    @Field(() => Boolean, {nullable:true})
    regionId?: true;

    @Field(() => Boolean, {nullable:true})
    recommendationCloudId?: true;

    @Field(() => Boolean, {nullable:true})
    priority?: true;

    @Field(() => Boolean, {nullable:true})
    potentialSaving?: true;

    @Field(() => Boolean, {nullable:true})
    currencyUnit?: true;

    @Field(() => Boolean, {nullable:true})
    cloudState?: true;

    @Field(() => Boolean, {nullable:true})
    state?: true;

    @Field(() => Boolean, {nullable:true})
    location?: true;

    @Field(() => Boolean, {nullable:true})
    action?: true;

    @Field(() => Boolean, {nullable:true})
    category?: true;

    @Field(() => Boolean, {nullable:true})
    reason?: true;

    @Field(() => Boolean, {nullable:true})
    durationInSecond?: true;

    @Field(() => Boolean, {nullable:true})
    lastRefreshTime?: true;

    @Field(() => Boolean, {nullable:true})
    displayResourceConsoleUrl?: true;

    @Field(() => Boolean, {nullable:true})
    resourceConsoleUrl?: true;

    @Field(() => Boolean, {nullable:true})
    type?: true;

    @Field(() => Boolean, {nullable:true})
    variant?: true;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
