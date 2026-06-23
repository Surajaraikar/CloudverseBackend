import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightScalarWhereInput } from './recommender-insight-scalar-where.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateManyMutationInput } from './recommender-insight-update-many-mutation.input';

@InputType()
export class RecommenderInsightUpdateManyWithWhereWithoutRecommendationInput {

    @Field(() => RecommenderInsightScalarWhereInput, {nullable:false})
    @Type(() => RecommenderInsightScalarWhereInput)
    where!: RecommenderInsightScalarWhereInput;

    @Field(() => RecommenderInsightUpdateManyMutationInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateManyMutationInput)
    data!: RecommenderInsightUpdateManyMutationInput;
}
