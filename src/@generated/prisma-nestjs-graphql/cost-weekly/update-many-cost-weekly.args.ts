import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyUpdateManyMutationInput } from './cost-weekly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostWeeklyWhereInput } from './cost-weekly-where.input';

@ArgsType()
export class UpdateManyCostWeeklyArgs {

    @Field(() => CostWeeklyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyUpdateManyMutationInput)
    data!: CostWeeklyUpdateManyMutationInput;

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    @Type(() => CostWeeklyWhereInput)
    where?: CostWeeklyWhereInput;
}
