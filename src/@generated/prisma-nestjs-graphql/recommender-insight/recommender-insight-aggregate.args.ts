import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereInput } from './recommender-insight-where.input';
import { Type } from 'class-transformer';
import { RecommenderInsightOrderByWithRelationInput } from './recommender-insight-order-by-with-relation.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Int } from '@nestjs/graphql';
import { RecommenderInsightCountAggregateInput } from './recommender-insight-count-aggregate.input';
import { RecommenderInsightAvgAggregateInput } from './recommender-insight-avg-aggregate.input';
import { RecommenderInsightSumAggregateInput } from './recommender-insight-sum-aggregate.input';
import { RecommenderInsightMinAggregateInput } from './recommender-insight-min-aggregate.input';
import { RecommenderInsightMaxAggregateInput } from './recommender-insight-max-aggregate.input';

@ArgsType()
export class RecommenderInsightAggregateArgs {

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    @Type(() => RecommenderInsightWhereInput)
    where?: RecommenderInsightWhereInput;

    @Field(() => [RecommenderInsightOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<RecommenderInsightOrderByWithRelationInput>;

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:true})
    cursor?: RecommenderInsightWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => RecommenderInsightCountAggregateInput, {nullable:true})
    _count?: RecommenderInsightCountAggregateInput;

    @Field(() => RecommenderInsightAvgAggregateInput, {nullable:true})
    _avg?: RecommenderInsightAvgAggregateInput;

    @Field(() => RecommenderInsightSumAggregateInput, {nullable:true})
    _sum?: RecommenderInsightSumAggregateInput;

    @Field(() => RecommenderInsightMinAggregateInput, {nullable:true})
    _min?: RecommenderInsightMinAggregateInput;

    @Field(() => RecommenderInsightMaxAggregateInput, {nullable:true})
    _max?: RecommenderInsightMaxAggregateInput;
}
