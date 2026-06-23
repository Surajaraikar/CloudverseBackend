import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingCreateWithoutResourceDataInput } from './product-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { ProductMappingCreateOrConnectWithoutResourceDataInput } from './product-mapping-create-or-connect-without-resource-data.input';
import { ProductMappingUpsertWithWhereUniqueWithoutResourceDataInput } from './product-mapping-upsert-with-where-unique-without-resource-data.input';
import { ProductMappingCreateManyResourceDataInputEnvelope } from './product-mapping-create-many-resource-data-input-envelope.input';
import { ProductMappingWhereUniqueInput } from './product-mapping-where-unique.input';
import { ProductMappingUpdateWithWhereUniqueWithoutResourceDataInput } from './product-mapping-update-with-where-unique-without-resource-data.input';
import { ProductMappingUpdateManyWithWhereWithoutResourceDataInput } from './product-mapping-update-many-with-where-without-resource-data.input';
import { ProductMappingScalarWhereInput } from './product-mapping-scalar-where.input';

@InputType()
export class ProductMappingUncheckedUpdateManyWithoutResourceDataNestedInput {

    @Field(() => [ProductMappingCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingCreateWithoutResourceDataInput)
    create?: Array<ProductMappingCreateWithoutResourceDataInput>;

    @Field(() => [ProductMappingCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<ProductMappingCreateOrConnectWithoutResourceDataInput>;

    @Field(() => [ProductMappingUpsertWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingUpsertWithWhereUniqueWithoutResourceDataInput)
    upsert?: Array<ProductMappingUpsertWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => ProductMappingCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => ProductMappingCreateManyResourceDataInputEnvelope)
    createMany?: ProductMappingCreateManyResourceDataInputEnvelope;

    @Field(() => [ProductMappingWhereUniqueInput], {nullable:true})
    @Type(() => ProductMappingWhereUniqueInput)
    set?: Array<ProductMappingWhereUniqueInput>;

    @Field(() => [ProductMappingWhereUniqueInput], {nullable:true})
    @Type(() => ProductMappingWhereUniqueInput)
    disconnect?: Array<ProductMappingWhereUniqueInput>;

    @Field(() => [ProductMappingWhereUniqueInput], {nullable:true})
    @Type(() => ProductMappingWhereUniqueInput)
    delete?: Array<ProductMappingWhereUniqueInput>;

    @Field(() => [ProductMappingWhereUniqueInput], {nullable:true})
    @Type(() => ProductMappingWhereUniqueInput)
    connect?: Array<ProductMappingWhereUniqueInput>;

    @Field(() => [ProductMappingUpdateWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingUpdateWithWhereUniqueWithoutResourceDataInput)
    update?: Array<ProductMappingUpdateWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => [ProductMappingUpdateManyWithWhereWithoutResourceDataInput], {nullable:true})
    @Type(() => ProductMappingUpdateManyWithWhereWithoutResourceDataInput)
    updateMany?: Array<ProductMappingUpdateManyWithWhereWithoutResourceDataInput>;

    @Field(() => [ProductMappingScalarWhereInput], {nullable:true})
    @Type(() => ProductMappingScalarWhereInput)
    deleteMany?: Array<ProductMappingScalarWhereInput>;
}
