import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationWhereInput } from './recommendation-where.input';
import { Type } from 'class-transformer';
import { RecommendationOrderByWithAggregationInput } from './recommendation-order-by-with-aggregation.input';
import { RecommendationScalarFieldEnum } from './recommendation-scalar-field.enum';
import { RecommendationScalarWhereWithAggregatesInput } from './recommendation-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { RecommendationCountAggregateInput } from './recommendation-count-aggregate.input';
import { RecommendationAvgAggregateInput } from './recommendation-avg-aggregate.input';
import { RecommendationSumAggregateInput } from './recommendation-sum-aggregate.input';
import { RecommendationMinAggregateInput } from './recommendation-min-aggregate.input';
import { RecommendationMaxAggregateInput } from './recommendation-max-aggregate.input';

@ArgsType()
export class RecommendationGroupByArgs {

    @Field(() => RecommendationWhereInput, {nullable:true})
    @Type(() => RecommendationWhereInput)
    where?: RecommendationWhereInput;

    @Field(() => [RecommendationOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<RecommendationOrderByWithAggregationInput>;

    @Field(() => [RecommendationScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof RecommendationScalarFieldEnum>;

    @Field(() => RecommendationScalarWhereWithAggregatesInput, {nullable:true})
    having?: RecommendationScalarWhereWithAggregatesInput;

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
