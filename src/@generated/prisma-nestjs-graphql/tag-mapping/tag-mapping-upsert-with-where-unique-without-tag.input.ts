import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingUpdateWithoutTagInput } from './tag-mapping-update-without-tag.input';
import { TagMappingCreateWithoutTagInput } from './tag-mapping-create-without-tag.input';

@InputType()
export class TagMappingUpsertWithWhereUniqueWithoutTagInput {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingUpdateWithoutTagInput, {nullable:false})
    @Type(() => TagMappingUpdateWithoutTagInput)
    update!: TagMappingUpdateWithoutTagInput;

    @Field(() => TagMappingCreateWithoutTagInput, {nullable:false})
    @Type(() => TagMappingCreateWithoutTagInput)
    create!: TagMappingCreateWithoutTagInput;
}
