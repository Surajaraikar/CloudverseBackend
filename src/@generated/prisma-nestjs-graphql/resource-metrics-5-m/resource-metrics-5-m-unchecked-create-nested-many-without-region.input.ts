import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateWithoutRegionInput } from './resource-metrics-5-m-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mCreateOrConnectWithoutRegionInput } from './resource-metrics-5-m-create-or-connect-without-region.input';
import { ResourceMetrics5mCreateManyRegionInputEnvelope } from './resource-metrics-5-m-create-many-region-input-envelope.input';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';

@InputType()
export class ResourceMetrics5mUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceMetrics5mCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateWithoutRegionInput)
    create?: Array<ResourceMetrics5mCreateWithoutRegionInput>;

    @Field(() => [ResourceMetrics5mCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetrics5mCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceMetrics5mCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetrics5mCreateManyRegionInputEnvelope)
    createMany?: ResourceMetrics5mCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    connect?: Array<ResourceMetrics5mWhereUniqueInput>;
}
