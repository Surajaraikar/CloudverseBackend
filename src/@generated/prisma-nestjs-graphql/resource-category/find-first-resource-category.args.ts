import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereInput } from './resource-category-where.input';
import { Type } from 'class-transformer';
import { ResourceCategoryOrderByWithRelationInput } from './resource-category-order-by-with-relation.input';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceCategoryScalarFieldEnum } from './resource-category-scalar-field.enum';

@ArgsType()
export class FindFirstResourceCategoryArgs {

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    @Type(() => ResourceCategoryWhereInput)
    where?: ResourceCategoryWhereInput;

    @Field(() => [ResourceCategoryOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceCategoryOrderByWithRelationInput>;

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:true})
    cursor?: ResourceCategoryWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceCategoryScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceCategoryScalarFieldEnum>;
}
