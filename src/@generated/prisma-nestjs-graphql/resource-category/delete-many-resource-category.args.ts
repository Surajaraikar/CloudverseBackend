import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereInput } from './resource-category-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceCategoryArgs {

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    @Type(() => ResourceCategoryWhereInput)
    where?: ResourceCategoryWhereInput;
}
