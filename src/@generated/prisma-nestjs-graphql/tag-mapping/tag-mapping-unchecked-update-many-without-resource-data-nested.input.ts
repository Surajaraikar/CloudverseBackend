import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateWithoutResourceDataInput } from './tag-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { TagMappingCreateOrConnectWithoutResourceDataInput } from './tag-mapping-create-or-connect-without-resource-data.input';
import { TagMappingUpsertWithWhereUniqueWithoutResourceDataInput } from './tag-mapping-upsert-with-where-unique-without-resource-data.input';
import { TagMappingCreateManyResourceDataInputEnvelope } from './tag-mapping-create-many-resource-data-input-envelope.input';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { TagMappingUpdateWithWhereUniqueWithoutResourceDataInput } from './tag-mapping-update-with-where-unique-without-resource-data.input';
import { TagMappingUpdateManyWithWhereWithoutResourceDataInput } from './tag-mapping-update-many-with-where-without-resource-data.input';
import { TagMappingScalarWhereInput } from './tag-mapping-scalar-where.input';

@InputType()
export class TagMappingUncheckedUpdateManyWithoutResourceDataNestedInput {

    @Field(() => [TagMappingCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingCreateWithoutResourceDataInput)
    create?: Array<TagMappingCreateWithoutResourceDataInput>;

    @Field(() => [TagMappingCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<TagMappingCreateOrConnectWithoutResourceDataInput>;

    @Field(() => [TagMappingUpsertWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingUpsertWithWhereUniqueWithoutResourceDataInput)
    upsert?: Array<TagMappingUpsertWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => TagMappingCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => TagMappingCreateManyResourceDataInputEnvelope)
    createMany?: TagMappingCreateManyResourceDataInputEnvelope;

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

    @Field(() => [TagMappingUpdateWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingUpdateWithWhereUniqueWithoutResourceDataInput)
    update?: Array<TagMappingUpdateWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => [TagMappingUpdateManyWithWhereWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingUpdateManyWithWhereWithoutResourceDataInput)
    updateMany?: Array<TagMappingUpdateManyWithWhereWithoutResourceDataInput>;

    @Field(() => [TagMappingScalarWhereInput], {nullable:true})
    @Type(() => TagMappingScalarWhereInput)
    deleteMany?: Array<TagMappingScalarWhereInput>;
}
