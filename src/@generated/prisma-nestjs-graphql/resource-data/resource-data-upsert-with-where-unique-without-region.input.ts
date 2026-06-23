import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataUpdateWithoutRegionInput } from './resource-data-update-without-region.input';
import { ResourceDataCreateWithoutRegionInput } from './resource-data-create-without-region.input';

@InputType()
export class ResourceDataUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutRegionInput)
    update!: ResourceDataUpdateWithoutRegionInput;

    @Field(() => ResourceDataCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRegionInput)
    create!: ResourceDataCreateWithoutRegionInput;
}
