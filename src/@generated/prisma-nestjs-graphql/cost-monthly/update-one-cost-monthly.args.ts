import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyUpdateInput } from './cost-monthly-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyArgs {

    @Field(() => CostMonthlyUpdateInput, {nullable:false})
    @Type(() => CostMonthlyUpdateInput)
    data!: CostMonthlyUpdateInput;

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;
}
