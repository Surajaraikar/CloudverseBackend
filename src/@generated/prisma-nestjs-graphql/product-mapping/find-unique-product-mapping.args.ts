import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueProductMappingArgs {

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;
}
