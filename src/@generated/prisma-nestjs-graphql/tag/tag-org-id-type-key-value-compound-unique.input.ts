import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { TagType } from '../prisma/tag-type.enum';

@InputType()
export class TagOrgIdTypeKeyValueCompoundUniqueInput {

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
}
