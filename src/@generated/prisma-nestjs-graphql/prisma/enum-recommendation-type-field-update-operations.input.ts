import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationType } from './recommendation-type.enum';

@InputType()
export class EnumRecommendationTypeFieldUpdateOperationsInput {

    @Field(() => RecommendationType, {nullable:true})
    set?: keyof typeof RecommendationType;
}
