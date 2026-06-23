import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumCloudProviderFieldUpdateOperationsInput } from '../prisma/enum-cloud-provider-field-update-operations.input';
import { ResourceDataUpdateOneWithoutRecommendationNestedInput } from '../resource-data/resource-data-update-one-without-recommendation-nested.input';
import { RegionMappingUpdateOneWithoutRecommendationNestedInput } from '../region-mapping/region-mapping-update-one-without-recommendation-nested.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableEnumRecommendationPriorityFieldUpdateOperationsInput } from '../prisma/nullable-enum-recommendation-priority-field-update-operations.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { NullableEnumCurrencyUnitFieldUpdateOperationsInput } from '../prisma/nullable-enum-currency-unit-field-update-operations.input';
import { EnumCloudRecommendationStateFieldUpdateOperationsInput } from '../prisma/enum-cloud-recommendation-state-field-update-operations.input';
import { EnumRecommendationStateFieldUpdateOperationsInput } from '../prisma/enum-recommendation-state-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { EnumRecommendationTypeFieldUpdateOperationsInput } from '../prisma/enum-recommendation-type-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import * as Validator from 'class-validator';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { JobInfoUpdateOneRequiredWithoutRecommendationNestedInput } from '../job-info/job-info-update-one-required-without-recommendation-nested.input';
import { RecommenderInsightUpdateManyWithoutRecommendationNestedInput } from '../recommender-insight/recommender-insight-update-many-without-recommendation-nested.input';

@InputType()
export class RecommendationUpdateInput {

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    title?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    description?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumCloudProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumCloudProviderFieldUpdateOperationsInput;

    @Field(() => ResourceDataUpdateOneWithoutRecommendationNestedInput, {nullable:true})
    resourceData?: ResourceDataUpdateOneWithoutRecommendationNestedInput;

    @Field(() => RegionMappingUpdateOneWithoutRecommendationNestedInput, {nullable:true})
    region?: RegionMappingUpdateOneWithoutRecommendationNestedInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    recommendationCloudId?: StringFieldUpdateOperationsInput;

    @Field(() => NullableEnumRecommendationPriorityFieldUpdateOperationsInput, {nullable:true})
    priority?: NullableEnumRecommendationPriorityFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    potentialSaving?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => NullableEnumCurrencyUnitFieldUpdateOperationsInput, {nullable:true})
    currencyUnit?: NullableEnumCurrencyUnitFieldUpdateOperationsInput;

    @Field(() => EnumCloudRecommendationStateFieldUpdateOperationsInput, {nullable:true})
    cloudState?: EnumCloudRecommendationStateFieldUpdateOperationsInput;

    @Field(() => EnumRecommendationStateFieldUpdateOperationsInput, {nullable:true})
    state?: EnumRecommendationStateFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    location?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    action?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    category?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    reason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    durationInSecond?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    lastRefreshTime?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    displayResourceConsoleUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    resourceConsoleUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumRecommendationTypeFieldUpdateOperationsInput, {nullable:true})
    type?: EnumRecommendationTypeFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutRecommendationNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutRecommendationNestedInput;

    @Field(() => RecommenderInsightUpdateManyWithoutRecommendationNestedInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUpdateManyWithoutRecommendationNestedInput;
}
