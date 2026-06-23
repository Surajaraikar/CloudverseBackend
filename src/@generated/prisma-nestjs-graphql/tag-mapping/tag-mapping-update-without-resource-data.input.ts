import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagUpdateOneRequiredWithoutTagMappingNestedInput } from '../tag/tag-update-one-required-without-tag-mapping-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingUpdateWithoutResourceDataInput {

    @Field(() => TagUpdateOneRequiredWithoutTagMappingNestedInput, {nullable:true})
    tag?: TagUpdateOneRequiredWithoutTagMappingNestedInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;
}
