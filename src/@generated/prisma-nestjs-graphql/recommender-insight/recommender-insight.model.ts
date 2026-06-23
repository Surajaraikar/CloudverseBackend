import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceData } from '../resource-data/resource-data.model';
import { Recommendation } from '../recommendation/recommendation.model';
import { JobInfo } from '../job-info/job-info.model';
import { RecommenderInsightCount } from './recommender-insight-count.output';

@ObjectType()
export class RecommenderInsight {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    name!: string | null;

    @Field(() => String, {nullable:true})
    description!: string | null;

    @Field(() => String, {nullable:true})
    category!: string | null;

    @Field(() => String, {nullable:true})
    state!: string | null;

    @Field(() => String, {nullable:true})
    insightSubtype!: string | null;

    @Field(() => String, {nullable:true})
    severity!: string | null;

    @Field(() => String, {nullable:true})
    location!: string | null;

    @Field(() => GraphQLJSON, {nullable:true})
    variant!: any | null;

    @Field(() => String, {nullable:false})
    recommenderInsightCloudId!: string;

    @Field(() => Int, {nullable:true})
    resourceDataId!: number | null;

    @Field(() => ResourceData, {nullable:true})
    resourceData?: ResourceData | null;

    @Field(() => [Recommendation], {nullable:true})
    recommendation?: Array<Recommendation>;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => JobInfo, {nullable:false})
    jobInfo?: JobInfo;

    @Field(() => RecommenderInsightCount, {nullable:false})
    _count?: RecommenderInsightCount;
}
