import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereUniqueInput } from '../resource-metrics-5-m/resource-metrics-5-m-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mCreateInput } from '../resource-metrics-5-m/resource-metrics-5-m-create.input';
import { ResourceMetrics5mUpdateInput } from '../resource-metrics-5-m/resource-metrics-5-m-update.input';

@ArgsType()
export class UpsertOneResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;

    @Field(() => ResourceMetrics5mCreateInput, {nullable:false})
    @Type(() => ResourceMetrics5mCreateInput)
    create!: ResourceMetrics5mCreateInput;

    @Field(() => ResourceMetrics5mUpdateInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateInput)
    update!: ResourceMetrics5mUpdateInput;
}
