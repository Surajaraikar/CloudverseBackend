import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { ProductMappingCreateInput } from './product-mapping-create.input';
import { ProductMappingUpdateInput } from './product-mapping-update.input';

@ArgsType()
export class UpsertOneProductMappingArgs {

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;

    @Field(() => ProductMappingCreateInput, {nullable:false})
    @Type(() => ProductMappingCreateInput)
    create!: ProductMappingCreateInput;

    @Field(() => ProductMappingUpdateInput, {nullable:false})
    @Type(() => ProductMappingUpdateInput)
    update!: ProductMappingUpdateInput;
}
