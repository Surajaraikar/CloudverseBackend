import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyCreateInput } from './cost-monthly-create.input';
import { CostMonthlyUpdateInput } from './cost-monthly-update.input';

@ArgsType()
export class UpsertOneCostMonthlyArgs {

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;

    @Field(() => CostMonthlyCreateInput, {nullable:false})
    @Type(() => CostMonthlyCreateInput)
    create!: CostMonthlyCreateInput;

    @Field(() => CostMonthlyUpdateInput, {nullable:false})
    @Type(() => CostMonthlyUpdateInput)
    update!: CostMonthlyUpdateInput;
}
