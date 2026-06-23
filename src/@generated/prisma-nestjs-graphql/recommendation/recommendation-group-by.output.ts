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
import { GraphQLJSON } from 'graphql-type-json';
import { RecommendationCountAggregate } from './recommendation-count-aggregate.output';
import { RecommendationAvgAggregate } from './recommendation-avg-aggregate.output';
import { RecommendationSumAggregate } from './recommendation-sum-aggregate.output';
import { RecommendationMinAggregate } from './recommendation-min-aggregate.output';
import { RecommendationMaxAggregate } from './recommendation-max-aggregate.output';

@ObjectType()
export class RecommendationGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    title?: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => CloudProvider, {nullable:false})
    provider!: keyof typeof CloudProvider;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => String, {nullable:false})
    recommendationCloudId!: string;

    @Field(() => RecommendationPriority, {nullable:true})
    priority?: keyof typeof RecommendationPriority;

    @Field(() => Float, {nullable:true})
    potentialSaving?: number;

    @Field(() => String, {nullable:true})
    currencyUnit?: string;

    @Field(() => CloudRecommendationState, {nullable:false})
    cloudState!: keyof typeof CloudRecommendationState;

    @Field(() => RecommendationState, {nullable:false})
    state!: keyof typeof RecommendationState;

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

    @Field(() => RecommendationType, {nullable:false})
    type!: keyof typeof RecommendationType;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => RecommendationCountAggregate, {nullable:true})
    _count?: RecommendationCountAggregate;

    @Field(() => RecommendationAvgAggregate, {nullable:true})
    _avg?: RecommendationAvgAggregate;

    @Field(() => RecommendationSumAggregate, {nullable:true})
    _sum?: RecommendationSumAggregate;

    @Field(() => RecommendationMinAggregate, {nullable:true})
    _min?: RecommendationMinAggregate;

    @Field(() => RecommendationMaxAggregate, {nullable:true})
    _max?: RecommendationMaxAggregate;
}
