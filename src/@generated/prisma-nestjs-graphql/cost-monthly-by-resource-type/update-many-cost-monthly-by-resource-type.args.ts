import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeUpdateManyMutationInput } from './cost-monthly-by-resource-type-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeWhereInput } from './cost-monthly-by-resource-type-where.input';

@ArgsType()
export class UpdateManyCostMonthlyByResourceTypeArgs {

    @Field(() => CostMonthlyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeUpdateManyMutationInput)
    data!: CostMonthlyByResourceTypeUpdateManyMutationInput;

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereInput)
    where?: CostMonthlyByResourceTypeWhereInput;
}
