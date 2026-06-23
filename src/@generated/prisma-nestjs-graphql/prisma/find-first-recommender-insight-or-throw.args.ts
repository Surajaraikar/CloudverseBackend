import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereInput } from '../recommender-insight/recommender-insight-where.input';
import { Type } from 'class-transformer';
import { RecommenderInsightOrderByWithRelationInput } from '../recommender-insight/recommender-insight-order-by-with-relation.input';
import { RecommenderInsightWhereUniqueInput } from '../recommender-insight/recommender-insight-where-unique.input';
import { Int } from '@nestjs/graphql';
import { RecommenderInsightScalarFieldEnum } from '../recommender-insight/recommender-insight-scalar-field.enum';

@ArgsType()
export class FindFirstRecommenderInsightOrThrowArgs {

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

    @Field(() => [RecommenderInsightScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof RecommenderInsightScalarFieldEnum>;
}
