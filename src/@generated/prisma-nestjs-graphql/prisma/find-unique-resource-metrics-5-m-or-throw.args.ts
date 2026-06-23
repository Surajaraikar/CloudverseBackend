import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereUniqueInput } from '../resource-metrics-5-m/resource-metrics-5-m-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceMetrics5MOrThrowArgs {

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    where!: ResourceMetrics5mWhereUniqueInput;
}
