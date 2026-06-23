import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateWithoutResourceDataInput } from './tag-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { TagMappingCreateOrConnectWithoutResourceDataInput } from './tag-mapping-create-or-connect-without-resource-data.input';
import { TagMappingCreateManyResourceDataInputEnvelope } from './tag-mapping-create-many-resource-data-input-envelope.input';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';

@InputType()
export class TagMappingUncheckedCreateNestedManyWithoutResourceDataInput {

    @Field(() => [TagMappingCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingCreateWithoutResourceDataInput)
    create?: Array<TagMappingCreateWithoutResourceDataInput>;

    @Field(() => [TagMappingCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => TagMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<TagMappingCreateOrConnectWithoutResourceDataInput>;

    @Field(() => TagMappingCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => TagMappingCreateManyResourceDataInputEnvelope)
    createMany?: TagMappingCreateManyResourceDataInputEnvelope;

    @Field(() => [TagMappingWhereUniqueInput], {nullable:true})
    @Type(() => TagMappingWhereUniqueInput)
    connect?: Array<TagMappingWhereUniqueInput>;
}
