import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { TagMappingResourceDataIdTagIdCompoundUniqueInput } from './tag-mapping-resource-data-id-tag-id-compound-unique.input';

@InputType()
export class TagMappingWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => TagMappingResourceDataIdTagIdCompoundUniqueInput, {nullable:true})
    resourceDataId_tagId?: TagMappingResourceDataIdTagIdCompoundUniqueInput;
}
