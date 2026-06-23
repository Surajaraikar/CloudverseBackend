import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { TagMappingCreateInput } from './tag-mapping-create.input';
import { TagMappingUpdateInput } from './tag-mapping-update.input';

@ArgsType()
export class UpsertOneTagMappingArgs {

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;

    @Field(() => TagMappingCreateInput, {nullable:false})
    @Type(() => TagMappingCreateInput)
    create!: TagMappingCreateInput;

    @Field(() => TagMappingUpdateInput, {nullable:false})
    @Type(() => TagMappingUpdateInput)
    update!: TagMappingUpdateInput;
}
