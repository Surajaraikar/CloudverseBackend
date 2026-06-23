import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutProductMappingInput } from './resource-data-create-without-product-mapping.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutProductMappingInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutProductMappingInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutProductMappingInput)
    create!: ResourceDataCreateWithoutProductMappingInput;
}
