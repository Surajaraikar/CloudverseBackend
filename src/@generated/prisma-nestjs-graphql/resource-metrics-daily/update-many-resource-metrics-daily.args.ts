import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyUpdateManyMutationInput } from './resource-metrics-daily-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyWhereInput } from './resource-metrics-daily-where.input';

@ArgsType()
export class UpdateManyResourceMetricsDailyArgs {

    @Field(() => ResourceMetricsDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateManyMutationInput)
    data!: ResourceMetricsDailyUpdateManyMutationInput;

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsDailyWhereInput)
    where?: ResourceMetricsDailyWhereInput;
}
