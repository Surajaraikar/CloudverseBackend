import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { TagType } from '../prisma/tag-type.enum';
import { HideField } from '@nestjs/graphql';
import { TagMappingCreateNestedManyWithoutTagInput } from '../tag-mapping/tag-mapping-create-nested-many-without-tag.input';

@InputType()
export class TagCreateInput {

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    orgId!: number;

    @Field(() => TagType, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(TagType)
    type!: keyof typeof TagType;

    @Field(() => String, {nullable:false})
    @Validator.IsOptional()
    @Validator.IsString()
    key!: string;

    @Field(() => String, {nullable:false})
    @Validator.IsOptional()
    @Validator.IsString()
    value!: string;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    tagMapping?: TagMappingCreateNestedManyWithoutTagInput;
}
