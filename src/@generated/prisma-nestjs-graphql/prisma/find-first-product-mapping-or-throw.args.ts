import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingWhereInput } from '../product-mapping/product-mapping-where.input';
import { Type } from 'class-transformer';
import { ProductMappingOrderByWithRelationInput } from '../product-mapping/product-mapping-order-by-with-relation.input';
import { ProductMappingWhereUniqueInput } from '../product-mapping/product-mapping-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ProductMappingScalarFieldEnum } from '../product-mapping/product-mapping-scalar-field.enum';

@ArgsType()
export class FindFirstProductMappingOrThrowArgs {

    @Field(() => ProductMappingWhereInput, {nullable:true})
    @Type(() => ProductMappingWhereInput)
    where?: ProductMappingWhereInput;

    @Field(() => [ProductMappingOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ProductMappingOrderByWithRelationInput>;

    @Field(() => ProductMappingWhereUniqueInput, {nullable:true})
    cursor?: ProductMappingWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ProductMappingScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ProductMappingScalarFieldEnum>;
}
