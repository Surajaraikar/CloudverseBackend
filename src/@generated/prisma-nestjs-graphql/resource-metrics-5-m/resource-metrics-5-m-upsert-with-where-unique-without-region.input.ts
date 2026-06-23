import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mUpdateWithoutRegionInput } from './resource-metrics-5-m-update-without-region.input';
import { ResourceMetrics5mCreateWithoutRegionInput } from './resource-metrics-5-m-create-without-region.input';

@InputType()
export class ResourceMetrics5mUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;

    @Field(() => ResourceMetrics5mUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateWithoutRegionInput)
    update!: ResourceMetrics5mUpdateWithoutRegionInput;

    @Field(() => ResourceMetrics5mCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetrics5mCreateWithoutRegionInput)
    create!: ResourceMetrics5mCreateWithoutRegionInput;
}
