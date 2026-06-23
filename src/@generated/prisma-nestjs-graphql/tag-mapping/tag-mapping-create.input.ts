import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateNestedOneWithoutTagMappingInput } from '../resource-data/resource-data-create-nested-one-without-tag-mapping.input';
import { HideField } from '@nestjs/graphql';
import { TagCreateNestedOneWithoutTagMappingInput } from '../tag/tag-create-nested-one-without-tag-mapping.input';

@InputType()
export class TagMappingCreateInput {

    @HideField()
    resourceData!: ResourceDataCreateNestedOneWithoutTagMappingInput;

    @HideField()
    tag!: TagCreateNestedOneWithoutTagMappingInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
