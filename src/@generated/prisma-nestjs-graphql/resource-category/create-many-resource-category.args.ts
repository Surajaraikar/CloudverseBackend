import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryCreateManyInput } from './resource-category-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceCategoryArgs {

    @Field(() => [ResourceCategoryCreateManyInput], {nullable:false})
    @Type(() => ResourceCategoryCreateManyInput)
    data!: Array<ResourceCategoryCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
