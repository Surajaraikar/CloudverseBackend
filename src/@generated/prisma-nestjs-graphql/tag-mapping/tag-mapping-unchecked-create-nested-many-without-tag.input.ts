import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateWithoutTagInput } from './tag-mapping-create-without-tag.input';
import { Type } from 'class-transformer';
import { TagMappingCreateOrConnectWithoutTagInput } from './tag-mapping-create-or-connect-without-tag.input';
import { TagMappingCreateManyTagInputEnvelope } from './tag-mapping-create-many-tag-input-envelope.input';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';

@InputType()
export class TagMappingUncheckedCreateNestedManyWithoutTagInput {

    @Field(() => [TagMappingCreateWithoutTagInput], {nullable:true})
    @Type(() => TagMappingCreateWithoutTagInput)
    create?: Array<TagMappingCreateWithoutTagInput>;

    @Field(() => [TagMappingCreateOrConnectWithoutTagInput], {nullable:true})
    @Type(() => TagMappingCreateOrConnectWithoutTagInput)
    connectOrCreate?: Array<TagMappingCreateOrConnectWithoutTagInput>;

    @Field(() => TagMappingCreateManyTagInputEnvelope, {nullable:true})
    @Type(() => TagMappingCreateManyTagInputEnvelope)
    createMany?: TagMappingCreateManyTagInputEnvelope;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    connect?: Array<TagMappingWhereUniqueInput>;
}
