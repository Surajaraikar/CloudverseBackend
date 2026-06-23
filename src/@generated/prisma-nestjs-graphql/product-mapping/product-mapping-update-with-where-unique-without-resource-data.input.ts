import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { ProductMappingUpdateWithoutResourceDataInput } from './product-mapping-update-without-resource-data.input';

@InputType()
export class ProductMappingUpdateWithWhereUniqueWithoutResourceDataInput {

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;

    @Field(() => ProductMappingUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => ProductMappingUpdateWithoutResourceDataInput)
    data!: ProductMappingUpdateWithoutResourceDataInput;
}
