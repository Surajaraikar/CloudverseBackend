import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateNestedOneWithoutTagMappingInput } from '../resource-data/resource-data-create-nested-one-without-tag-mapping.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingCreateWithoutTagInput {

    @HideField()
    resourceData!: ResourceDataCreateNestedOneWithoutTagMappingInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
