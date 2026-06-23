import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingUpdateWithoutResourceDataInput } from './tag-mapping-update-without-resource-data.input';
import { TagMappingCreateWithoutResourceDataInput } from './tag-mapping-create-without-resource-data.input';

@InputType()
export class TagMappingUpsertWithWhereUniqueWithoutResourceDataInput {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => TagMappingUpdateWithoutResourceDataInput)
    update!: TagMappingUpdateWithoutResourceDataInput;

    @Field(() => TagMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => TagMappingCreateWithoutResourceDataInput)
    create!: TagMappingCreateWithoutResourceDataInput;
}
