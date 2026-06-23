import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryWhereInput } from './resource-category-where.input';

@InputType()
export class ResourceCategoryRelationFilter {

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    is?: ResourceCategoryWhereInput;

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    isNot?: ResourceCategoryWhereInput;
}
