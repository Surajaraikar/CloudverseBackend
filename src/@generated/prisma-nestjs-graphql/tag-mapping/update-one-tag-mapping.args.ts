import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingUpdateInput } from './tag-mapping-update.input';
import { Type } from 'class-transformer';
import { TagMappingWhereUniqueInput } from './tag-mapping-where-unique.input';

@ArgsType()
export class UpdateOneTagMappingArgs {

    @Field(() => TagMappingUpdateInput, {nullable:false})
    @Type(() => TagMappingUpdateInput)
    data!: TagMappingUpdateInput;

    @Field(() => TagMappingWhereUniqueInput, {nullable:false})
    @Type(() => TagMappingWhereUniqueInput)
    where!: TagMappingWhereUniqueInput;
}
