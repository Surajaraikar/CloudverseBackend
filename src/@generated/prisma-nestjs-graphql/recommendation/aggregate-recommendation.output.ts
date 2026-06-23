import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { RecommendationCountAggregate } from './recommendation-count-aggregate.output';
import { RecommendationAvgAggregate } from './recommendation-avg-aggregate.output';
import { RecommendationSumAggregate } from './recommendation-sum-aggregate.output';
import { RecommendationMinAggregate } from './recommendation-min-aggregate.output';
import { RecommendationMaxAggregate } from './recommendation-max-aggregate.output';

@ObjectType()
export class AggregateRecommendation {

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
