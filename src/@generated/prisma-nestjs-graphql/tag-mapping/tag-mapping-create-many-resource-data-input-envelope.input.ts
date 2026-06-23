import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagMappingCreateManyResourceDataInput } from './tag-mapping-create-many-resource-data.input';
import { Type } from 'class-transformer';

@InputType()
export class TagMappingCreateManyResourceDataInputEnvelope {

    @Field(() => [TagMappingCreateManyResourceDataInput], {nullable:false})
    @Type(() => TagMappingCreateManyResourceDataInput)
    data!: Array<TagMappingCreateManyResourceDataInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
