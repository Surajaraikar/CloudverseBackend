import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingCreateInput } from './product-mapping-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneProductMappingArgs {

    @Field(() => ProductMappingCreateInput, {nullable:false})
    @Type(() => ProductMappingCreateInput)
    @ValidateNested()
    data!: ProductMappingCreateInput;
}
