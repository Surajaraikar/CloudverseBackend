import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRegionInput } from './resource-data-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRegionInput } from './resource-data-create-or-connect-without-region.input';
import { ResourceDataUpsertWithWhereUniqueWithoutRegionInput } from './resource-data-upsert-with-where-unique-without-region.input';
import { ResourceDataCreateManyRegionInputEnvelope } from './resource-data-create-many-region-input-envelope.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithWhereUniqueWithoutRegionInput } from './resource-data-update-with-where-unique-without-region.input';
import { ResourceDataUpdateManyWithWhereWithoutRegionInput } from './resource-data-update-many-with-where-without-region.input';
import { ResourceDataScalarWhereInput } from './resource-data-scalar-where.input';

@InputType()
export class ResourceDataUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceDataCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataCreateWithoutRegionInput)
    create?: Array<ResourceDataCreateWithoutRegionInput>;

    @Field(() => [ResourceDataCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceDataCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceDataUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceDataUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceDataCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceDataCreateManyRegionInputEnvelope)
    createMany?: ResourceDataCreateManyRegionInputEnvelope;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    set?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    disconnect?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    delete?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceDataUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceDataUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceDataUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceDataUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceDataScalarWhereInput], {nullable:true})
    @Type(() => ResourceDataScalarWhereInput)
    deleteMany?: Array<ResourceDataScalarWhereInput>;
}
