import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagCreateWithoutTagMappingInput } from './tag-create-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { TagCreateOrConnectWithoutTagMappingInput } from './tag-create-or-connect-without-tag-mapping.input';
import { TagUpsertWithoutTagMappingInput } from './tag-upsert-without-tag-mapping.input';
import { TagWhereUniqueInput } from './tag-where-unique.input';
import { TagUpdateWithoutTagMappingInput } from './tag-update-without-tag-mapping.input';

@InputType()
export class TagUpdateOneRequiredWithoutTagMappingNestedInput {

    @Field(() => TagCreateWithoutTagMappingInput, {nullable:true})
    @Type(() => TagCreateWithoutTagMappingInput)
    create?: TagCreateWithoutTagMappingInput;

    @Field(() => TagCreateOrConnectWithoutTagMappingInput, {nullable:true})
    @Type(() => TagCreateOrConnectWithoutTagMappingInput)
    connectOrCreate?: TagCreateOrConnectWithoutTagMappingInput;

    @Field(() => TagUpsertWithoutTagMappingInput, {nullable:true})
    @Type(() => TagUpsertWithoutTagMappingInput)
    upsert?: TagUpsertWithoutTagMappingInput;

    @Field(() => TagWhereUniqueInput, {nullable:true})
    @Type(() => TagWhereUniqueInput)
    connect?: TagWhereUniqueInput;

    @Field(() => TagUpdateWithoutTagMappingInput, {nullable:true})
    @Type(() => TagUpdateWithoutTagMappingInput)
    update?: TagUpdateWithoutTagMappingInput;
}
