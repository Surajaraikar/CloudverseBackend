import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mUpdateManyMutationInput } from '../resource-metrics-5-m/resource-metrics-5-m-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mWhereInput } from '../resource-metrics-5-m/resource-metrics-5-m-where.input';

@ArgsType()
export class UpdateManyResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateManyMutationInput)
    data!: ResourceMetrics5mUpdateManyMutationInput;

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    @Type(() => ResourceMetrics5mWhereInput)
    where?: ResourceMetrics5mWhereInput;
}
