import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyCreateInput } from './cost-weekly-create.input';
import { CostWeeklyUpdateInput } from './cost-weekly-update.input';

@ArgsType()
export class UpsertOneCostWeeklyArgs {

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;

    @Field(() => CostWeeklyCreateInput, {nullable:false})
    @Type(() => CostWeeklyCreateInput)
    create!: CostWeeklyCreateInput;

    @Field(() => CostWeeklyUpdateInput, {nullable:false})
    @Type(() => CostWeeklyUpdateInput)
    update!: CostWeeklyUpdateInput;
}
