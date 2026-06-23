import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import * as Validator from 'class-validator';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { EnumResourceDataStateFieldUpdateOperationsInput } from '../prisma/enum-resource-data-state-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { TagMappingUncheckedUpdateManyWithoutResourceDataNestedInput } from '../tag-mapping/tag-mapping-unchecked-update-many-without-resource-data-nested.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { ProductMappingUncheckedUpdateManyWithoutResourceDataNestedInput } from '../product-mapping/product-mapping-unchecked-update-many-without-resource-data-nested.input';
import { RecommendationUncheckedUpdateManyWithoutResourceDataNestedInput } from '../recommendation/recommendation-unchecked-update-many-without-resource-data-nested.input';
import { RecommenderInsightUncheckedUpdateManyWithoutResourceDataNestedInput } from '../recommender-insight/recommender-insight-unchecked-update-many-without-resource-data-nested.input';

@InputType()
export class ResourceDataUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    cloudId?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    name?: NullableStringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    jobInfoId?: IntFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => EnumResourceDataStateFieldUpdateOperationsInput, {nullable:true})
    resourceState?: EnumResourceDataStateFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    resourceCreatedTime?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    regionId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    zoneId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    createdBy?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    updatedBy?: NullableIntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => TagMappingUncheckedUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    tagMapping?: TagMappingUncheckedUpdateManyWithoutResourceDataNestedInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    accruedCost?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => ProductMappingUncheckedUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    productMapping?: ProductMappingUncheckedUpdateManyWithoutResourceDataNestedInput;

    @Field(() => RecommendationUncheckedUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    recommendation?: RecommendationUncheckedUpdateManyWithoutResourceDataNestedInput;

    @Field(() => RecommenderInsightUncheckedUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUncheckedUpdateManyWithoutResourceDataNestedInput;
}
