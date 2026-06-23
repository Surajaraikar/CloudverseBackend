import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { TagOrgIdTypeKeyValueCompoundUniqueInput } from './tag-org-id-type-key-value-compound-unique.input';

@InputType()
export class TagWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => TagOrgIdTypeKeyValueCompoundUniqueInput, {nullable:true})
    orgId_type_key_value?: TagOrgIdTypeKeyValueCompoundUniqueInput;
}
