import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutTagMappingInput } from './resource-data-create-without-tag-mapping.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutTagMappingInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutTagMappingInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutTagMappingInput)
    create!: ResourceDataCreateWithoutTagMappingInput;
}
