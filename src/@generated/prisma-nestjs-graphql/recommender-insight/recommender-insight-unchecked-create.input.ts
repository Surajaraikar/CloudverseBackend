import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { RecommendationUncheckedCreateNestedManyWithoutRecommenderInsightInput } from '../recommendation/recommendation-unchecked-create-nested-many-without-recommender-insight.input';
import * as Validator from 'class-validator';

@InputType()
export class RecommenderInsightUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    category?: string;

    @Field(() => String, {nullable:true})
    state?: string;

    @Field(() => String, {nullable:true})
    insightSubtype?: string;

    @Field(() => String, {nullable:true})
    severity?: string;

    @Field(() => String, {nullable:true})
    location?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => String, {nullable:false})
    recommenderInsightCloudId!: string;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => RecommendationUncheckedCreateNestedManyWithoutRecommenderInsightInput, {nullable:true})
    recommendation?: RecommendationUncheckedCreateNestedManyWithoutRecommenderInsightInput;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsBoolean()
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;
}
