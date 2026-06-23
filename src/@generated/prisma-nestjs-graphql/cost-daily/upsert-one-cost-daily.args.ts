import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyCreateInput } from './cost-daily-create.input';
import { CostDailyUpdateInput } from './cost-daily-update.input';

@ArgsType()
export class UpsertOneCostDailyArgs {

    @Field(() => CostDailyWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyWhereUniqueInput)
    where!: CostDailyWhereUniqueInput;

    @Field(() => CostDailyCreateInput, {nullable:false})
    @Type(() => CostDailyCreateInput)
    create!: CostDailyCreateInput;

    @Field(() => CostDailyUpdateInput, {nullable:false})
    @Type(() => CostDailyUpdateInput)
    update!: CostDailyUpdateInput;
}
