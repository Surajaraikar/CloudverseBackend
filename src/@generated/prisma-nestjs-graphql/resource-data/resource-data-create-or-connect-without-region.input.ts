import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutRegionInput } from './resource-data-create-without-region.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutRegionInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRegionInput)
    create!: ResourceDataCreateWithoutRegionInput;
}
