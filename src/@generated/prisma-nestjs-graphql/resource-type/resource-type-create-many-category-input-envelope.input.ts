import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeCreateManyCategoryInput } from './resource-type-create-many-category.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceTypeCreateManyCategoryInputEnvelope {

    @Field(() => [ResourceTypeCreateManyCategoryInput], {nullable:false})
    @Type(() => ResourceTypeCreateManyCategoryInput)
    data!: Array<ResourceTypeCreateManyCategoryInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
