import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingWhereInput } from './product-mapping-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyProductMappingArgs {

    @Field(() => ProductMappingWhereInput, {nullable:true})
    @Type(() => ProductMappingWhereInput)
    where?: ProductMappingWhereInput;
}
