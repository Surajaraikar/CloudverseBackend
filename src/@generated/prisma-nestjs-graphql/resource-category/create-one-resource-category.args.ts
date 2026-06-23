import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryCreateInput } from './resource-category-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceCategoryArgs {

    @Field(() => ResourceCategoryCreateInput, {nullable:false})
    @Type(() => ResourceCategoryCreateInput)
    @ValidateNested()
    data!: ResourceCategoryCreateInput;
}
