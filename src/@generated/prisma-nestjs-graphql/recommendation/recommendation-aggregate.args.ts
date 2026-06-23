import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationWhereInput } from './recommendation-where.input';
import { Type } from 'class-transformer';
import { RecommendationOrderByWithRelationInput } from './recommendation-order-by-with-relation.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Int } from '@nestjs/graphql';
import { RecommendationCountAggregateInput } from './recommendation-count-aggregate.input';
import { RecommendationAvgAggregateInput } from './recommendation-avg-aggregate.input';
import { RecommendationSumAggregateInput } from './recommendation-sum-aggregate.input';
import { RecommendationMinAggregateInput } from './recommendation-min-aggregate.input';
import { RecommendationMaxAggregateInput } from './recommendation-max-aggregate.input';

@ArgsType()
export class RecommendationAggregateArgs {

    @Field(() => RecommendationWhereInput, {nullable:true})
    @Type(() => RecommendationWhereInput)
    where?: RecommendationWhereInput;

    @Field(() => [RecommendationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<RecommendationOrderByWithRelationInput>;

    @Field(() => RecommendationWhereUniqueInput, {nullable:true})
    cursor?: RecommendationWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => RecommendationCountAggregateInput, {nullable:true})
    _count?: RecommendationCountAggregateInput;

    @Field(() => RecommendationAvgAggregateInput, {nullable:true})
    _avg?: RecommendationAvgAggregateInput;

    @Field(() => RecommendationSumAggregateInput, {nullable:true})
    _sum?: RecommendationSumAggregateInput;

    @Field(() => RecommendationMinAggregateInput, {nullable:true})
    _min?: RecommendationMinAggregateInput;

    @Field(() => RecommendationMaxAggregateInput, {nullable:true})
    _max?: RecommendationMaxAggregateInput;
}
