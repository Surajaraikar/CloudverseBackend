import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagWhereUniqueInput } from './tag-where-unique.input';
import { Type } from 'class-transformer';
import { TagCreateWithoutTagMappingInput } from './tag-create-without-tag-mapping.input';

@InputType()
export class TagCreateOrConnectWithoutTagMappingInput {

    @Field(() => TagWhereUniqueInput, {nullable:false})
    @Type(() => TagWhereUniqueInput)
    where!: TagWhereUniqueInput;

    @Field(() => TagCreateWithoutTagMappingInput, {nullable:false})
    @Type(() => TagCreateWithoutTagMappingInput)
    create!: TagCreateWithoutTagMappingInput;
}
