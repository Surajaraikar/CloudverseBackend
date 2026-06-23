import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingCreateWithoutTagInput } from './tag-mapping-create-without-tag.input';

@InputType()
export class TagMappingCreateOrConnectWithoutTagInput {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingCreateWithoutTagInput, {nullable:false})
    @Type(() => TagMappingCreateWithoutTagInput)
    create!: TagMappingCreateWithoutTagInput;
}
