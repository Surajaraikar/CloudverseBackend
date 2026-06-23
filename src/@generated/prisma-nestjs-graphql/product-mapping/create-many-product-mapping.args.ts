import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingCreateManyInput } from './product-mapping-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyProductMappingArgs {

    @Field(() => [ProductMappingCreateManyInput], {nullable:false})
    @Type(() => ProductMappingCreateManyInput)
    data!: Array<ProductMappingCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
