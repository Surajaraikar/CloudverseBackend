import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateWithoutTagInput } from './tag-mapping-create-without-tag.input';
import { Type } from 'class-transformer';
import { TagMappingCreateOrConnectWithoutTagInput } from './tag-mapping-create-or-connect-without-tag.input';
import { TagMappingUpsertWithWhereUniqueWithoutTagInput } from './tag-mapping-upsert-with-where-unique-without-tag.input';
import { TagMappingCreateManyTagInputEnvelope } from './tag-mapping-create-many-tag-input-envelope.input';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { TagMappingUpdateWithWhereUniqueWithoutTagInput } from './tag-mapping-update-with-where-unique-without-tag.input';
import { TagMappingUpdateManyWithWhereWithoutTagInput } from './tag-mapping-update-many-with-where-without-tag.input';
import { TagMappingScalarWhereInput } from './tag-mapping-scalar-where.input';

@InputType()
export class TagMappingUncheckedUpdateManyWithoutTagNestedInput {

    @Field(() => [TagMappingCreateWithoutTagInput], {nullable:true})
    @Type(() => TagMappingCreateWithoutTagInput)
    create?: Array<TagMappingCreateWithoutTagInput>;

    @Field(() => [TagMappingCreateOrConnectWithoutTagInput], {nullable:true})
    @Type(() => TagMappingCreateOrConnectWithoutTagInput)
    connectOrCreate?: Array<TagMappingCreateOrConnectWithoutTagInput>;

    @Field(() => [TagMappingUpsertWithWhereUniqueWithoutTagInput], {nullable:true})
    @Type(() => TagMappingUpsertWithWhereUniqueWithoutTagInput)
    upsert?: Array<TagMappingUpsertWithWhereUniqueWithoutTagInput>;

    @Field(() => TagMappingCreateManyTagInputEnvelope, {nullable:true})
    @Type(() => TagMappingCreateManyTagInputEnvelope)
    createMany?: TagMappingCreateManyTagInputEnvelope;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    set?: Array<TagMappingWhereUniqueInput>;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    disconnect?: Array<TagMappingWhereUniqueInput>;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    delete?: Array<TagMappingWhereUniqueInput>;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    connect?: Array<TagMappingWhereUniqueInput>;

    @Field(() => [TagMappingUpdateWithWhereUniqueWithoutTagInput], {nullable:true})
    @Type(() => TagMappingUpdateWithWhereUniqueWithoutTagInput)
    update?: Array<TagMappingUpdateWithWhereUniqueWithoutTagInput>;

    @Field(() => [TagMappingUpdateManyWithWhereWithoutTagInput], {nullable:true})
    @Type(() => TagMappingUpdateManyWithWhereWithoutTagInput)
    updateMany?: Array<TagMappingUpdateManyWithWhereWithoutTagInput>;

    @Field(() => [TagMappingScalarWhereInput], {nullable:true})
    @Type(() => TagMappingScalarWhereInput)
    deleteMany?: Array<TagMappingScalarWhereInput>;
}
