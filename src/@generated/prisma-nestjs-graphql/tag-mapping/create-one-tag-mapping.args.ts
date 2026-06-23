import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingCreateInput } from './tag-mapping-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneTagMappingArgs {

    @Field(() => TagMappingCreateInput, {nullable:false})
    @Type(() => TagMappingCreateInput)
    @ValidateNested()
    data!: TagMappingCreateInput;
}
