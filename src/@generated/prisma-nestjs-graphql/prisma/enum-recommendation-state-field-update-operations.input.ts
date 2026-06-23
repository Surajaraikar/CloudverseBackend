import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationState } from './recommendation-state.enum';

@InputType()
export class EnumRecommendationStateFieldUpdateOperationsInput {

    @Field(() => RecommendationState, {nullable:true})
    set?: keyof typeof RecommendationState;
}
