import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingUpdateWithoutResourceDataInput } from './tag-mapping-update-without-resource-data.input';

@InputType()
export class TagMappingUpdateWithWhereUniqueWithoutResourceDataInput {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => TagMappingUpdateWithoutResourceDataInput)
    data!: TagMappingUpdateWithoutResourceDataInput;
}
