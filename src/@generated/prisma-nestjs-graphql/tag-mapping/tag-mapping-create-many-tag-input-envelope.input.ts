import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateManyTagInput } from './tag-mapping-create-many-tag.input';
import { Type } from 'class-transformer';

@InputType()
export class TagMappingCreateManyTagInputEnvelope {

    @Field(() => [TagMappingCreateManyTagInput], {nullable:false})
    @Type(() => TagMappingCreateManyTagInput)
    data!: Array<TagMappingCreateManyTagInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
