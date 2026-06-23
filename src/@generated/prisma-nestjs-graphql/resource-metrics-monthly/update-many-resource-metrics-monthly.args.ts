import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyUpdateManyMutationInput } from './resource-metrics-monthly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyWhereInput } from './resource-metrics-monthly-where.input';

@ArgsType()
export class UpdateManyResourceMetricsMonthlyArgs {

    @Field(() => ResourceMetricsMonthlyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateManyMutationInput)
    data!: ResourceMetricsMonthlyUpdateManyMutationInput;

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereInput)
    where?: ResourceMetricsMonthlyWhereInput;
}
