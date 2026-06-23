import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { RecommenderInsightCountAggregate } from './recommender-insight-count-aggregate.output';
import { RecommenderInsightAvgAggregate } from './recommender-insight-avg-aggregate.output';
import { RecommenderInsightSumAggregate } from './recommender-insight-sum-aggregate.output';
import { RecommenderInsightMinAggregate } from './recommender-insight-min-aggregate.output';
import { RecommenderInsightMaxAggregate } from './recommender-insight-max-aggregate.output';

@ObjectType()
export class AggregateRecommenderInsight {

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
