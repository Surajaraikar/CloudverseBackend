import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataUpdateOneRequiredWithoutTagMappingNestedInput } from '../resource-data/resource-data-update-one-required-without-tag-mapping-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingUpdateWithoutTagInput {

    @Field(() => ResourceDataUpdateOneRequiredWithoutTagMappingNestedInput, {nullable:true})
    resourceData?: ResourceDataUpdateOneRequiredWithoutTagMappingNestedInput;

    @HideField()
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;
}
