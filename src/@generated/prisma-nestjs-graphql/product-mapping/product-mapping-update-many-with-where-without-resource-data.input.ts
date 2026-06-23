import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingScalarWhereInput } from './product-mapping-scalar-where.input';
import { Type } from 'class-transformer';
import { ProductMappingUpdateManyMutationInput } from './product-mapping-update-many-mutation.input';

@InputType()
export class ProductMappingUpdateManyWithWhereWithoutResourceDataInput {

    @Field(() => ProductMappingScalarWhereInput, {nullable:false})
    @Type(() => ProductMappingScalarWhereInput)
    where!: ProductMappingScalarWhereInput;

    @Field(() => ProductMappingUpdateManyMutationInput, {nullable:false})
    @Type(() => ProductMappingUpdateManyMutationInput)
    data!: ProductMappingUpdateManyMutationInput;
}
