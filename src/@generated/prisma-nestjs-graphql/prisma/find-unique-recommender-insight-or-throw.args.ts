import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from '../recommender-insight/recommender-insight-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueRecommenderInsightOrThrowArgs {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;
}
