import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudRecommendationState } from './cloud-recommendation-state.enum';

@InputType()
export class EnumCloudRecommendationStateFieldUpdateOperationsInput {

    @Field(() => CloudRecommendationState, {nullable:true})
    set?: keyof typeof CloudRecommendationState;
}
