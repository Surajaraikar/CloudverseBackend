import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mUpdateInput } from '../resource-metrics-5-m/resource-metrics-5-m-update.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mWhereUniqueInput } from '../resource-metrics-5-m/resource-metrics-5-m-where-unique.input';

@ArgsType()
export class UpdateOneResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mUpdateInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateInput)
    data!: ResourceMetrics5mUpdateInput;

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;
}
