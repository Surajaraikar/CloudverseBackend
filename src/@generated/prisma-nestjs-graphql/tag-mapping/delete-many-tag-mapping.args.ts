import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingWhereInput } from './tag-mapping-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyTagMappingArgs {

    @Field(() => TagMappingWhereInput, {nullable:true})
    @Type(() => TagMappingWhereInput)
    where?: TagMappingWhereInput;
}
