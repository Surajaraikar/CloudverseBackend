import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { ResourceCategoryUpdateOneRequiredWithoutResourceTypesNestedInput } from '../resource-category/resource-category-update-one-required-without-resource-types-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { JobInfoUpdateManyWithoutResourceTypeNestedInput } from '../job-info/job-info-update-many-without-resource-type-nested.input';

@InputType()
export class ResourceTypeUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    label?: NullableStringFieldUpdateOperationsInput;

    @Field(() => ResourceCategoryUpdateOneRequiredWithoutResourceTypesNestedInput, {nullable:true})
    category?: ResourceCategoryUpdateOneRequiredWithoutResourceTypesNestedInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => JobInfoUpdateManyWithoutResourceTypeNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateManyWithoutResourceTypeNestedInput;
}
