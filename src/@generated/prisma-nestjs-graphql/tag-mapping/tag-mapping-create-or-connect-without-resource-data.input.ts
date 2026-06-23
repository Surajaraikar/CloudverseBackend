import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingCreateWithoutResourceDataInput } from './tag-mapping-create-without-resource-data.input';

@InputType()
export class TagMappingCreateOrConnectWithoutResourceDataInput {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => TagMappingCreateWithoutResourceDataInput)
    create!: TagMappingCreateWithoutResourceDataInput;
}
