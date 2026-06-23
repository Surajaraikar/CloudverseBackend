import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagCreateWithoutTagMappingInput } from './tag-create-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { TagCreateOrConnectWithoutTagMappingInput } from './tag-create-or-connect-without-tag-mapping.input';
import { TagWhereUniqueInput } from './tag-where-unique.input';

@InputType()
export class TagCreateNestedOneWithoutTagMappingInput {

    @Field(() => TagCreateWithoutTagMappingInput, {nullable:true})
    @Type(() => TagCreateWithoutTagMappingInput)
    create?: TagCreateWithoutTagMappingInput;

    @Field(() => TagCreateOrConnectWithoutTagMappingInput, {nullable:true})
    @Type(() => TagCreateOrConnectWithoutTagMappingInput)
    connectOrCreate?: TagCreateOrConnectWithoutTagMappingInput;

    @Field(() => TagWhereUniqueInput, {nullable:true})
    @Type(() => TagWhereUniqueInput)
    connect?: TagWhereUniqueInput;
}
