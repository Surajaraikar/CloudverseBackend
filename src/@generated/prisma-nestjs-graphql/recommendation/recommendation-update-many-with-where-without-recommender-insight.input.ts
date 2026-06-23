import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationScalarWhereInput } from './recommendation-scalar-where.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateManyMutationInput } from './recommendation-update-many-mutation.input';

@InputType()
export class RecommendationUpdateManyWithWhereWithoutRecommenderInsightInput {

    @Field(() => RecommendationScalarWhereInput, {nullable:false})
    @Type(() => RecommendationScalarWhereInput)
    where!: RecommendationScalarWhereInput;

    @Field(() => RecommendationUpdateManyMutationInput, {nullable:false})
    @Type(() => RecommendationUpdateManyMutationInput)
    data!: RecommendationUpdateManyMutationInput;
}
