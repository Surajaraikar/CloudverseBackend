import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutTagMappingInput } from './resource-data-create-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutTagMappingInput } from './resource-data-create-or-connect-without-tag-mapping.input';
import { ResourceDataUpsertWithoutTagMappingInput } from './resource-data-upsert-without-tag-mapping.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithoutTagMappingInput } from './resource-data-update-without-tag-mapping.input';

@InputType()
export class ResourceDataUpdateOneRequiredWithoutTagMappingNestedInput {

    @Field(() => ResourceDataCreateWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutTagMappingInput)
    create?: ResourceDataCreateWithoutTagMappingInput;

    @Field(() => ResourceDataCreateOrConnectWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutTagMappingInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutTagMappingInput;

    @Field(() => ResourceDataUpsertWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataUpsertWithoutTagMappingInput)
    upsert?: ResourceDataUpsertWithoutTagMappingInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataUpdateWithoutTagMappingInput)
    update?: ResourceDataUpdateWithoutTagMappingInput;
}
