import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingUpdateInput } from './product-mapping-update.input';
import { Type } from 'class-transformer';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';

@ArgsType()
export class UpdateOneProductMappingArgs {

    @Field(() => ProductMappingUpdateInput, {nullable:false})
    @Type(() => ProductMappingUpdateInput)
    data!: ProductMappingUpdateInput;

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;
}
