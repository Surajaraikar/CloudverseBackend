import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingUpdateManyMutationInput } from './tag-mapping-update-many-mutation.input';
import { Type } from 'class-transformer';
import { TagMappingWhereInput } from './tag-mapping-where.input';

@ArgsType()
export class UpdateManyTagMappingArgs {

    @Field(() => TagMappingUpdateManyMutationInput, {nullable:false})
    @Type(() => TagMappingUpdateManyMutationInput)
    data!: TagMappingUpdateManyMutationInput;

    @Field(() => TagMappingWhereInput, {nullable:true})
    @Type(() => TagMappingWhereInput)
    where?: TagMappingWhereInput;
}
