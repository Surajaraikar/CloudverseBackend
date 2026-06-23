import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingCreateManyInput } from './tag-mapping-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyTagMappingArgs {

    @Field(() => [TagMappingCreateManyInput], {nullable:false})
    @Type(() => TagMappingCreateManyInput)
    data!: Array<TagMappingCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
