import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingScalarWhereInput } from './tag-mapping-scalar-where.input';
import { Type } from 'class-transformer';
import { TagMappingUpdateManyMutationInput } from './tag-mapping-update-many-mutation.input';

@InputType()
export class TagMappingUpdateManyWithWhereWithoutResourceDataInput {

    @Field(() => TagMappingScalarWhereInput, {nullable:false})
    @Type(() => TagMappingScalarWhereInput)
    where!: TagMappingScalarWhereInput;

    @Field(() => TagMappingUpdateManyMutationInput, {nullable:false})
    @Type(() => TagMappingUpdateManyMutationInput)
    data!: TagMappingUpdateManyMutationInput;
}
