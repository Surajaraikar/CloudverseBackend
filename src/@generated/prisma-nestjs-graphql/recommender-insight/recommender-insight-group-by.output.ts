import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { RecommenderInsightCountAggregate } from './recommender-insight-count-aggregate.output';
import { RecommenderInsightAvgAggregate } from './recommender-insight-avg-aggregate.output';
import { RecommenderInsightSumAggregate } from './recommender-insight-sum-aggregate.output';
import { RecommenderInsightMinAggregate } from './recommender-insight-min-aggregate.output';
import { RecommenderInsightMaxAggregate } from './recommender-insight-max-aggregate.output';

@ObjectType()
export class RecommenderInsightGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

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

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => RecommenderInsightCountAggregate, {nullable:true})
    _count?: RecommenderInsightCountAggregate;

    @Field(() => RecommenderInsightAvgAggregate, {nullable:true})
    _avg?: RecommenderInsightAvgAggregate;

    @Field(() => RecommenderInsightSumAggregate, {nullable:true})
    _sum?: RecommenderInsightSumAggregate;

    @Field(() => RecommenderInsightMinAggregate, {nullable:true})
    _min?: RecommenderInsightMinAggregate;

    @Field(() => RecommenderInsightMaxAggregate, {nullable:true})
    _max?: RecommenderInsightMaxAggregate;
}
