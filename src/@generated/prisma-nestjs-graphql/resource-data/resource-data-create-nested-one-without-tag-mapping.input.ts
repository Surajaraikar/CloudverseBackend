import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutTagMappingInput } from './resource-data-create-without-tag-mapping.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutTagMappingInput } from './resource-data-create-or-connect-without-tag-mapping.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataCreateNestedOneWithoutTagMappingInput {

    @Field(() => ResourceDataCreateWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutTagMappingInput)
    create?: ResourceDataCreateWithoutTagMappingInput;

    @Field(() => ResourceDataCreateOrConnectWithoutTagMappingInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutTagMappingInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutTagMappingInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;
}
