import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyUpdateManyMutationInput } from './resource-metrics-weekly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyWhereInput } from './resource-metrics-weekly-where.input';

@ArgsType()
export class UpdateManyResourceMetricsWeeklyArgs {

    @Field(() => ResourceMetricsWeeklyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateManyMutationInput)
    data!: ResourceMetricsWeeklyUpdateManyMutationInput;

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereInput)
    where?: ResourceMetricsWeeklyWhereInput;
}
