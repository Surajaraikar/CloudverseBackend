import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationPriority } from './recommendation-priority.enum';

@InputType()
export class NullableEnumRecommendationPriorityFieldUpdateOperationsInput {

    @Field(() => RecommendationPriority, {nullable:true})
    set?: keyof typeof RecommendationPriority;
}
