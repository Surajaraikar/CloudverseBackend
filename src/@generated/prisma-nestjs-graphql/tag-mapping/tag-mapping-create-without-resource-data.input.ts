import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagCreateNestedOneWithoutTagMappingInput } from '../tag/tag-create-nested-one-without-tag-mapping.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingCreateWithoutResourceDataInput {

    @HideField()
    tag!: TagCreateNestedOneWithoutTagMappingInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
