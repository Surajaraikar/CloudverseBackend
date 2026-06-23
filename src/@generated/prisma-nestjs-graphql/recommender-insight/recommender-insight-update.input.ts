import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { ResourceDataUpdateOneWithoutRecommenderInsightNestedInput } from '../resource-data/resource-data-update-one-without-recommender-insight-nested.input';
import { RecommendationUpdateManyWithoutRecommenderInsightNestedInput } from '../recommendation/recommendation-update-many-without-recommender-insight-nested.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { JobInfoUpdateOneRequiredWithoutRecommenderInsightNestedInput } from '../job-info/job-info-update-one-required-without-recommender-insight-nested.input';

@InputType()
export class RecommenderInsightUpdateInput {

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    name?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    description?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    category?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    state?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    insightSubtype?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    severity?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    location?: NullableStringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    recommenderInsightCloudId?: StringFieldUpdateOperationsInput;

    @Field(() => ResourceDataUpdateOneWithoutRecommenderInsightNestedInput, {nullable:true})
    resourceData?: ResourceDataUpdateOneWithoutRecommenderInsightNestedInput;

    @Field(() => RecommendationUpdateManyWithoutRecommenderInsightNestedInput, {nullable:true})
    recommendation?: RecommendationUpdateManyWithoutRecommenderInsightNestedInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutRecommenderInsightNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutRecommenderInsightNestedInput;
}
