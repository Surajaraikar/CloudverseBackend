import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { ProductMappingCreateWithoutResourceDataInput } from './product-mapping-create-without-resource-data.input';

@InputType()
export class ProductMappingCreateOrConnectWithoutResourceDataInput {

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;

    @Field(() => ProductMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => ProductMappingCreateWithoutResourceDataInput)
    create!: ProductMappingCreateWithoutResourceDataInput;
}
