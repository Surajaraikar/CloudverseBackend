import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ProductMappingResourceDataIdProductIdCompoundUniqueInput } from './product-mapping-resource-data-id-product-id-compound-unique.input';

@InputType()
export class ProductMappingWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => ProductMappingResourceDataIdProductIdCompoundUniqueInput, {nullable:true})
    resourceDataId_productId?: ProductMappingResourceDataIdProductIdCompoundUniqueInput;
}
