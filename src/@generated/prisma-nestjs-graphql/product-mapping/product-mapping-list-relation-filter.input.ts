import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingWhereInput } from './product-mapping-where.input';

@InputType()
export class ProductMappingListRelationFilter {

    @Field(() => ProductMappingWhereInput, {nullable:true})
    every?: ProductMappingWhereInput;

    @Field(() => ProductMappingWhereInput, {nullable:true})
    some?: ProductMappingWhereInput;

    @Field(() => ProductMappingWhereInput, {nullable:true})
    none?: ProductMappingWhereInput;
}
