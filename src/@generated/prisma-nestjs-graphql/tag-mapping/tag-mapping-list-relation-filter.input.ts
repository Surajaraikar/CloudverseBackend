import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingWhereInput } from './tag-mapping-where.input';

@InputType()
export class TagMappingListRelationFilter {

    @Field(() => TagMappingWhereInput, {nullable:true})
    every?: TagMappingWhereInput;

    @Field(() => TagMappingWhereInput, {nullable:true})
    some?: TagMappingWhereInput;

    @Field(() => TagMappingWhereInput, {nullable:true})
    none?: TagMappingWhereInput;
}
