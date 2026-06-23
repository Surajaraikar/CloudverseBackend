import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataUpdateWithoutProductMappingInput } from './resource-data-update-without-product-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutProductMappingInput } from './resource-data-create-without-product-mapping.input';

@InputType()
export class ResourceDataUpsertWithoutProductMappingInput {

    @Field(() => ResourceDataUpdateWithoutProductMappingInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutProductMappingInput)
    update!: ResourceDataUpdateWithoutProductMappingInput;

    @Field(() => ResourceDataCreateWithoutProductMappingInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutProductMappingInput)
    create!: ResourceDataCreateWithoutProductMappingInput;
}
