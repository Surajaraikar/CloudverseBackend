import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereInput } from '../resource-metrics-5-m/resource-metrics-5-m-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    @Type(() => ResourceMetrics5mWhereInput)
    where?: ResourceMetrics5mWhereInput;
}
