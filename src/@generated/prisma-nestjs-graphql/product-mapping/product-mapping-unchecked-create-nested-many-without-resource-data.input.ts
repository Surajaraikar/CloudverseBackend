import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingCreateWithoutResourceDataInput } from './product-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { ProductMappingCreateOrConnectWithoutResourceDataInput } from './product-mapping-create-or-connect-without-resource-data.input';
import { ProductMappingCreateManyResourceDataInputEnvelope } from './product-mapping-create-many-resource-data-input-envelope.input';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';

@InputType()
export class ProductMappingUncheckedCreateNestedManyWithoutResourceDataInput {

    @Field(() => [ProductMappingCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingCreateWithoutResourceDataInput)
    create?: Array<ProductMappingCreateWithoutResourceDataInput>;

    @Field(() => [ProductMappingCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<ProductMappingCreateOrConnectWithoutResourceDataInput>;

    @Field(() => ProductMappingCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => ProductMappingCreateManyResourceDataInputEnvelope)
    createMany?: ProductMappingCreateManyResourceDataInputEnvelope;

    @Field(() => [ProductMappingWhereUniqueInput], {nullable:true})
    @Type(() => ProductMappingWhereUniqueInput)
    connect?: Array<ProductMappingWhereUniqueInput>;
}
