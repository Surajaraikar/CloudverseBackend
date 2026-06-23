import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeUpdateManyMutationInput } from './cost-daily-by-resource-type-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeWhereInput } from './cost-daily-by-resource-type-where.input';

@ArgsType()
export class UpdateManyCostDailyByResourceTypeArgs {

    @Field(() => CostDailyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateManyMutationInput)
    data!: CostDailyByResourceTypeUpdateManyMutationInput;

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereInput)
    where?: CostDailyByResourceTypeWhereInput;
}
