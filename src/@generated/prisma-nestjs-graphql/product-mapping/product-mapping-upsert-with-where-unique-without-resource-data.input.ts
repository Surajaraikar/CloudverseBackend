import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { ProductMappingUpdateWithoutResourceDataInput } from './product-mapping-update-without-resource-data.input';
import { ProductMappingCreateWithoutResourceDataInput } from './product-mapping-create-without-resource-data.input';

@InputType()
export class ProductMappingUpsertWithWhereUniqueWithoutResourceDataInput {

    @Field(() => ProductMappingWhereUniqueInput, {nullable:false})
    @Type(() => ProductMappingWhereUniqueInput)
    where!: ProductMappingWhereUniqueInput;

    @Field(() => ProductMappingUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => ProductMappingUpdateWithoutResourceDataInput)
    update!: ProductMappingUpdateWithoutResourceDataInput;

    @Field(() => ProductMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => ProductMappingCreateWithoutResourceDataInput)
    create!: ProductMappingCreateWithoutResourceDataInput;
}
