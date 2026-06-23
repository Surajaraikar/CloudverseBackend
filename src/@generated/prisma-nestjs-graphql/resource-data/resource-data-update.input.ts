import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { JobInfoUpdateOneRequiredWithoutResourceDataNestedInput } from '../job-info/job-info-update-one-required-without-resource-data-nested.input';
import { GraphQLJSON } from 'graphql-type-json';
import * as Validator from 'class-validator';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { EnumResourceDataStateFieldUpdateOperationsInput } from '../prisma/enum-resource-data-state-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { RegionMappingUpdateOneWithoutResourceDataNestedInput } from '../region-mapping/region-mapping-update-one-without-resource-data-nested.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { TagMappingUpdateManyWithoutResourceDataNestedInput } from '../tag-mapping/tag-mapping-update-many-without-resource-data-nested.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { ProductMappingUpdateManyWithoutResourceDataNestedInput } from '../product-mapping/product-mapping-update-many-without-resource-data-nested.input';
import { RecommendationUpdateManyWithoutResourceDataNestedInput } from '../recommendation/recommendation-update-many-without-resource-data-nested.input';
import { RecommenderInsightUpdateManyWithoutResourceDataNestedInput } from '../recommender-insight/recommender-insight-update-many-without-resource-data-nested.input';

@InputType()
export class ResourceDataUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    cloudId?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    name?: NullableStringFieldUpdateOperationsInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutResourceDataNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutResourceDataNestedInput;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => EnumResourceDataStateFieldUpdateOperationsInput, {nullable:true})
    resourceState?: EnumResourceDataStateFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    resourceCreatedTime?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => RegionMappingUpdateOneWithoutResourceDataNestedInput, {nullable:true})
    region?: RegionMappingUpdateOneWithoutResourceDataNestedInput;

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

    @Field(() => TagMappingUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    tagMapping?: TagMappingUpdateManyWithoutResourceDataNestedInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    accruedCost?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => ProductMappingUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    productMapping?: ProductMappingUpdateManyWithoutResourceDataNestedInput;

    @Field(() => RecommendationUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    recommendation?: RecommendationUpdateManyWithoutResourceDataNestedInput;

    @Field(() => RecommenderInsightUpdateManyWithoutResourceDataNestedInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUpdateManyWithoutResourceDataNestedInput;
}
