import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateWithoutRegionInput } from './resource-metrics-5-m-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mCreateOrConnectWithoutRegionInput } from './resource-metrics-5-m-create-or-connect-without-region.input';
import { ResourceMetrics5mUpsertWithWhereUniqueWithoutRegionInput } from './resource-metrics-5-m-upsert-with-where-unique-without-region.input';
import { ResourceMetrics5mCreateManyRegionInputEnvelope } from './resource-metrics-5-m-create-many-region-input-envelope.input';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';
import { ResourceMetrics5mUpdateWithWhereUniqueWithoutRegionInput } from './resource-metrics-5-m-update-with-where-unique-without-region.input';
import { ResourceMetrics5mUpdateManyWithWhereWithoutRegionInput } from './resource-metrics-5-m-update-many-with-where-without-region.input';
import { ResourceMetrics5mScalarWhereInput } from './resource-metrics-5-m-scalar-where.input';

@InputType()
export class ResourceMetrics5mUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceMetrics5mCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateWithoutRegionInput)
    create?: Array<ResourceMetrics5mCreateWithoutRegionInput>;

    @Field(() => [ResourceMetrics5mCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetrics5mCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceMetrics5mUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceMetrics5mUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceMetrics5mCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetrics5mCreateManyRegionInputEnvelope)
    createMany?: ResourceMetrics5mCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    set?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    disconnect?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    delete?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    connect?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceMetrics5mUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceMetrics5mUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceMetrics5mUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceMetrics5mScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetrics5mScalarWhereInput)
    deleteMany?: Array<ResourceMetrics5mScalarWhereInput>;
}
