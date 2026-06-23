import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from '../resource-type/resource-type-where.input';
import { Type } from 'class-transformer';
import { ResourceTypeOrderByWithRelationInput } from '../resource-type/resource-type-order-by-with-relation.input';
import { ResourceTypeWhereUniqueInput } from '../resource-type/resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceTypeScalarFieldEnum } from '../resource-type/resource-type-scalar-field.enum';

@ArgsType()
export class FindFirstResourceTypeOrThrowArgs {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    @Type(() => ResourceTypeWhereInput)
    where?: ResourceTypeWhereInput;

    @Field(() => [ResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceTypeOrderByWithRelationInput>;

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: ResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceTypeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceTypeScalarFieldEnum>;
}
