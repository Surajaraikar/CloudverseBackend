import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutProductMappingInput } from './resource-data-create-without-product-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutProductMappingInput } from './resource-data-create-or-connect-without-product-mapping.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataCreateNestedOneWithoutProductMappingInput {

    @Field(() => ResourceDataCreateWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutProductMappingInput)
    create?: ResourceDataCreateWithoutProductMappingInput;

    @Field(() => ResourceDataCreateOrConnectWithoutProductMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutProductMappingInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutProductMappingInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;
}
