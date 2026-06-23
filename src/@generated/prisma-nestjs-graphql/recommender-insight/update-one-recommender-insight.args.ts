import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightUpdateInput } from './recommender-insight-update.input';
import { Type } from 'class-transformer';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';

@ArgsType()
export class UpdateOneRecommenderInsightArgs {

    @Field(() => RecommenderInsightUpdateInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateInput)
    data!: RecommenderInsightUpdateInput;

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;
}
