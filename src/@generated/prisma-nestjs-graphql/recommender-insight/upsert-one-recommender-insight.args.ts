import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateInput } from './recommender-insight-create.input';
import { RecommenderInsightUpdateInput } from './recommender-insight-update.input';

@ArgsType()
export class UpsertOneRecommenderInsightArgs {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightCreateInput, {nullable:false})
    @Type(() => RecommenderInsightCreateInput)
    create!: RecommenderInsightCreateInput;

    @Field(() => RecommenderInsightUpdateInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateInput)
    update!: RecommenderInsightUpdateInput;
}
