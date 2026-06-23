import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagUpdateWithoutTagMappingInput } from './tag-update-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { TagCreateWithoutTagMappingInput } from './tag-create-without-tag-mapping.input';

@InputType()
export class TagUpsertWithoutTagMappingInput {

    @Field(() => TagUpdateWithoutTagMappingInput, {nullable:false})
    @Type(() => TagUpdateWithoutTagMappingInput)
    update!: TagUpdateWithoutTagMappingInput;

    @Field(() => TagCreateWithoutTagMappingInput, {nullable:false})
    @Type(() => TagCreateWithoutTagMappingInput)
    create!: TagCreateWithoutTagMappingInput;
}
