import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumTagTypeFieldUpdateOperationsInput } from '../prisma/enum-tag-type-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { HideField } from '@nestjs/graphql';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { TagMappingUncheckedUpdateManyWithoutTagNestedInput } from '../tag-mapping/tag-mapping-unchecked-update-many-without-tag-nested.input';

@InputType()
export class TagUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    orgId?: IntFieldUpdateOperationsInput;

    @Field(() => EnumTagTypeFieldUpdateOperationsInput, {nullable:true})
    type?: EnumTagTypeFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    key?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    value?: StringFieldUpdateOperationsInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;

    @HideField()
    tagMapping?: TagMappingUncheckedUpdateManyWithoutTagNestedInput;
}
