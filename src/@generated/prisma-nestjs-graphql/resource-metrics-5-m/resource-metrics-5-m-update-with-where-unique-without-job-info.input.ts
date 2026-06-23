import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mUpdateWithoutJobInfoInput } from './resource-metrics-5-m-update-without-job-info.input';

@InputType()
export class ResourceMetrics5mUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;

    @Field(() => ResourceMetrics5mUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateWithoutJobInfoInput)
    data!: ResourceMetrics5mUpdateWithoutJobInfoInput;
}
