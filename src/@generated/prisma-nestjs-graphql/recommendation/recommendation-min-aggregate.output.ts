import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { RecommendationPriority } from '../prisma/recommendation-priority.enum';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CloudRecommendationState } from '../prisma/cloud-recommendation-state.enum';
import { RecommendationState } from '../prisma/recommendation-state.enum';
import { RecommendationType } from '../prisma/recommendation-type.enum';

@ObjectType()
export class RecommendationMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    title?: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => CloudProvider, {nullable:true})
    provider?: keyof typeof CloudProvider;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => String, {nullable:true})
    recommendationCloudId?: string;

    @Field(() => RecommendationPriority, {nullable:true})
    priority?: keyof typeof RecommendationPriority;

    @Field(() => Float, {nullable:true})
    potentialSaving?: number;

    @Field(() => String, {nullable:true})
    currencyUnit?: string;

    @Field(() => CloudRecommendationState, {nullable:true})
    cloudState?: keyof typeof CloudRecommendationState;

    @Field(() => RecommendationState, {nullable:true})
    state?: keyof typeof RecommendationState;

    @Field(() => String, {nullable:true})
    location?: string;

    @Field(() => String, {nullable:true})
    action?: string;

    @Field(() => String, {nullable:true})
    category?: string;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => Int, {nullable:true})
    durationInSecond?: number;

    @Field(() => Date, {nullable:true})
    lastRefreshTime?: Date | string;

    @Field(() => String, {nullable:true})
    displayResourceConsoleUrl?: string;

    @Field(() => String, {nullable:true})
    resourceConsoleUrl?: string;

    @Field(() => RecommendationType, {nullable:true})
    type?: keyof typeof RecommendationType;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;
}
