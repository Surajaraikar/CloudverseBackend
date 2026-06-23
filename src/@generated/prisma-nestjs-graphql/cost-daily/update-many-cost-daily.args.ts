import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyUpdateManyMutationInput } from './cost-daily-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostDailyWhereInput } from './cost-daily-where.input';

@ArgsType()
export class UpdateManyCostDailyArgs {

    @Field(() => CostDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyUpdateManyMutationInput)
    data!: CostDailyUpdateManyMutationInput;

    @Field(() => CostDailyWhereInput, {nullable:true})
    @Type(() => CostDailyWhereInput)
    where?: CostDailyWhereInput;
}
