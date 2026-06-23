import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { HideField } from '@nestjs/graphql';
import { RecommendationPriority } from '../prisma/recommendation-priority.enum';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { CloudRecommendationState } from '../prisma/cloud-recommendation-state.enum';
import { RecommendationState } from '../prisma/recommendation-state.enum';
import { RecommendationType } from '../prisma/recommendation-type.enum';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class RecommendationCreateManyInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    title?: string;

    @Field(() => String, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    description?: string;

    @Field(() => CloudProvider, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(CloudProvider)
    provider!: keyof typeof CloudProvider;

    @HideField()
    resourceDataId?: number;

    @HideField()
    regionId?: string;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    recommendationCloudId!: string;

    @Field(() => RecommendationPriority, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsEnum(RecommendationPriority)
    priority?: keyof typeof RecommendationPriority;

    @Field(() => Float, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsNumber()
    potentialSaving?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    currencyUnit?: string;

    @Field(() => CloudRecommendationState, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(CloudRecommendationState)
    cloudState!: keyof typeof CloudRecommendationState;

    @Field(() => RecommendationState, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(RecommendationState)
    state!: keyof typeof RecommendationState;

    @Field(() => String, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    location?: string;

    @Field(() => String, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    action?: string;

    @Field(() => String, {nullable:true})
    @Validator.IsString()
    @Validator.IsOptional()
    category?: string;

    @Field(() => String, {nullable:true})
    @Validator.IsString()
    @Validator.IsOptional()
    reason?: string;

    @Field(() => Int, {nullable:true})
    @Validator.IsNumber()
    @Validator.IsOptional()
    durationInSecond?: number;

    @Field(() => Date, {nullable:true})
    lastRefreshTime?: Date | string;

    @Field(() => String, {nullable:true})
    displayResourceConsoleUrl?: string;

    @Field(() => String, {nullable:true})
    resourceConsoleUrl?: string;

    @Field(() => RecommendationType, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(RecommendationType)
    type?: keyof typeof RecommendationType;

    @HideField()
    variant?: any;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;
}
