import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from '../resource-data/resource-data-where.input';
import { Type } from 'class-transformer';
import { ResourceDataOrderByWithRelationInput } from '../resource-data/resource-data-order-by-with-relation.input';
import { ResourceDataWhereUniqueInput } from '../resource-data/resource-data-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceDataScalarFieldEnum } from '../resource-data/resource-data-scalar-field.enum';

@ArgsType()
export class FindFirstResourceDataOrThrowArgs {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    @Type(() => ResourceDataWhereInput)
    where?: ResourceDataWhereInput;

    @Field(() => [ResourceDataOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceDataOrderByWithRelationInput>;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    cursor?: ResourceDataWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceDataScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceDataScalarFieldEnum>;
}
