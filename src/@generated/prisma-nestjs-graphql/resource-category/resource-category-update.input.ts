import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumResourceCategoryTypeFieldUpdateOperationsInput } from '../prisma/enum-resource-category-type-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { ResourceTypeUpdateManyWithoutCategoryNestedInput } from '../resource-type/resource-type-update-many-without-category-nested.input';

@InputType()
export class ResourceCategoryUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    label?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumResourceCategoryTypeFieldUpdateOperationsInput, {nullable:true})
    type?: EnumResourceCategoryTypeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => ResourceTypeUpdateManyWithoutCategoryNestedInput, {nullable:true})
    resourceTypes?: ResourceTypeUpdateManyWithoutCategoryNestedInput;
}
