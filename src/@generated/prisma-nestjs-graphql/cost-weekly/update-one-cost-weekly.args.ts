import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyUpdateInput } from './cost-weekly-update.input';
import { Type } from 'class-transformer';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';

@ArgsType()
export class UpdateOneCostWeeklyArgs {

    @Field(() => CostWeeklyUpdateInput, {nullable:false})
    @Type(() => CostWeeklyUpdateInput)
    data!: CostWeeklyUpdateInput;

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;
}
