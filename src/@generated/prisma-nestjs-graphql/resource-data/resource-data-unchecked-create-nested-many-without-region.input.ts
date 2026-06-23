import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRegionInput } from './resource-data-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRegionInput } from './resource-data-create-or-connect-without-region.input';
import { ResourceDataCreateManyRegionInputEnvelope } from './resource-data-create-many-region-input-envelope.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceDataCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataCreateWithoutRegionInput)
    create?: Array<ResourceDataCreateWithoutRegionInput>;

    @Field(() => [ResourceDataCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceDataCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceDataCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceDataCreateManyRegionInputEnvelope)
    createMany?: ResourceDataCreateManyRegionInputEnvelope;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: Array<ResourceDataWhereUniqueInput>;
}
