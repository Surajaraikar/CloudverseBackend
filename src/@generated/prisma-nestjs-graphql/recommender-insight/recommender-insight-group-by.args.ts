import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereInput } from './recommender-insight-where.input';
import { Type } from 'class-transformer';
import { RecommenderInsightOrderByWithAggregationInput } from './recommender-insight-order-by-with-aggregation.input';
import { RecommenderInsightScalarFieldEnum } from './recommender-insight-scalar-field.enum';
import { RecommenderInsightScalarWhereWithAggregatesInput } from './recommender-insight-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { RecommenderInsightCountAggregateInput } from './recommender-insight-count-aggregate.input';
import { RecommenderInsightAvgAggregateInput } from './recommender-insight-avg-aggregate.input';
import { RecommenderInsightSumAggregateInput } from './recommender-insight-sum-aggregate.input';
import { RecommenderInsightMinAggregateInput } from './recommender-insight-min-aggregate.input';
import { RecommenderInsightMaxAggregateInput } from './recommender-insight-max-aggregate.input';

@ArgsType()
export class RecommenderInsightGroupByArgs {

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    @Type(() => RecommenderInsightWhereInput)
    where?: RecommenderInsightWhereInput;

    @Field(() => [RecommenderInsightOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<RecommenderInsightOrderByWithAggregationInput>;

    @Field(() => [RecommenderInsightScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof RecommenderInsightScalarFieldEnum>;

    @Field(() => RecommenderInsightScalarWhereWithAggregatesInput, {nullable:true})
    having?: RecommenderInsightScalarWhereWithAggregatesInput;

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
