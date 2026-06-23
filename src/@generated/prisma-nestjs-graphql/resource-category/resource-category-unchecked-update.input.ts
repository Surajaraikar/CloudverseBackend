import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumResourceCategoryTypeFieldUpdateOperationsInput } from '../prisma/enum-resource-category-type-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { ResourceTypeUncheckedUpdateManyWithoutCategoryNestedInput } from '../resource-type/resource-type-unchecked-update-many-without-category-nested.input';

@InputType()
export class ResourceCategoryUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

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

    @Field(() => ResourceTypeUncheckedUpdateManyWithoutCategoryNestedInput, {nullable:true})
    resourceTypes?: ResourceTypeUncheckedUpdateManyWithoutCategoryNestedInput;
}
