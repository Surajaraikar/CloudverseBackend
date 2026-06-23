import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingUpdateManyMutationInput } from './product-mapping-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ProductMappingWhereInput } from './product-mapping-where.input';

@ArgsType()
export class UpdateManyProductMappingArgs {

    @Field(() => ProductMappingUpdateManyMutationInput, {nullable:false})
    @Type(() => ProductMappingUpdateManyMutationInput)
    data!: ProductMappingUpdateManyMutationInput;

    @Field(() => ProductMappingWhereInput, {nullable:true})
    @Type(() => ProductMappingWhereInput)
    where?: ProductMappingWhereInput;
}
