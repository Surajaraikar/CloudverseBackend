import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceDataCreateNestedOneWithoutRecommenderInsightInput } from '../resource-data/resource-data-create-nested-one-without-recommender-insight.input';
import { RecommendationCreateNestedManyWithoutRecommenderInsightInput } from '../recommendation/recommendation-create-nested-many-without-recommender-insight.input';
import * as Validator from 'class-validator';
import { JobInfoCreateNestedOneWithoutRecommenderInsightInput } from '../job-info/job-info-create-nested-one-without-recommender-insight.input';

@InputType()
export class RecommenderInsightCreateInput {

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

    @Field(() => ResourceDataCreateNestedOneWithoutRecommenderInsightInput, {nullable:true})
    resourceData?: ResourceDataCreateNestedOneWithoutRecommenderInsightInput;

    @Field(() => RecommendationCreateNestedManyWithoutRecommenderInsightInput, {nullable:true})
    recommendation?: RecommendationCreateNestedManyWithoutRecommenderInsightInput;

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

    @Field(() => JobInfoCreateNestedOneWithoutRecommenderInsightInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutRecommenderInsightInput;
}
