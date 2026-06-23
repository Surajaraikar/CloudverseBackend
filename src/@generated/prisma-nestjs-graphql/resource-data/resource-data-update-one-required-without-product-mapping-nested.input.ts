import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutProductMappingInput } from './resource-data-create-without-product-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutProductMappingInput } from './resource-data-create-or-connect-without-product-mapping.input';
import { ResourceDataUpsertWithoutProductMappingInput } from './resource-data-upsert-without-product-mapping.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithoutProductMappingInput } from './resource-data-update-without-product-mapping.input';

@InputType()
export class ResourceDataUpdateOneRequiredWithoutProductMappingNestedInput {

    @Field(() => ResourceDataCreateWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutProductMappingInput)
    create?: ResourceDataCreateWithoutProductMappingInput;

    @Field(() => ResourceDataCreateOrConnectWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutProductMappingInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutProductMappingInput;

    @Field(() => ResourceDataUpsertWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataUpsertWithoutProductMappingInput)
    upsert?: ResourceDataUpsertWithoutProductMappingInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataUpdateWithoutProductMappingInput)
    update?: ResourceDataUpdateWithoutProductMappingInput;
}
