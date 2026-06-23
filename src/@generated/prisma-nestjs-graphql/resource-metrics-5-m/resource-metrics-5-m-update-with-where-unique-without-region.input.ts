import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mUpdateWithoutRegionInput } from './resource-metrics-5-m-update-without-region.input';

@InputType()
export class ResourceMetrics5mUpdateWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;

    @Field(() => ResourceMetrics5mUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateWithoutRegionInput)
    data!: ResourceMetrics5mUpdateWithoutRegionInput;
}
