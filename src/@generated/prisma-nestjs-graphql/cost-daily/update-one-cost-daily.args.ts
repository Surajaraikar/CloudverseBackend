import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyUpdateInput } from './cost-daily-update.input';
import { Type } from 'class-transformer';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';

@ArgsType()
export class UpdateOneCostDailyArgs {

    @Field(() => CostDailyUpdateInput, {nullable:false})
    @Type(() => CostDailyUpdateInput)
    data!: CostDailyUpdateInput;

    @Field(() => CostDailyWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyWhereUniqueInput)
    where!: CostDailyWhereUniqueInput;
}
