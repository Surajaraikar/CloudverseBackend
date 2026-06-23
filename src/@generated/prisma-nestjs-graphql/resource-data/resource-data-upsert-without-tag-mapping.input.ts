import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataUpdateWithoutTagMappingInput } from './resource-data-update-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutTagMappingInput } from './resource-data-create-without-tag-mapping.input';

@InputType()
export class ResourceDataUpsertWithoutTagMappingInput {

    @Field(() => ResourceDataUpdateWithoutTagMappingInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutTagMappingInput)
    update!: ResourceDataUpdateWithoutTagMappingInput;

    @Field(() => ResourceDataCreateWithoutTagMappingInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutTagMappingInput)
    create!: ResourceDataCreateWithoutTagMappingInput;
}
