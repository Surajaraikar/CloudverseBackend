import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyUpdateManyMutationInput } from './cost-monthly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyWhereInput } from './cost-monthly-where.input';

@ArgsType()
export class UpdateManyCostMonthlyArgs {

    @Field(() => CostMonthlyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyUpdateManyMutationInput)
    data!: CostMonthlyUpdateManyMutationInput;

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    @Type(() => CostMonthlyWhereInput)
    where?: CostMonthlyWhereInput;
}
