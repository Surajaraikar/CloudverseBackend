import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';
import { Type } from 'class-transformer';
import { StatisticDailyCreateInput } from './statistic-daily-create.input';
import { StatisticDailyUpdateInput } from './statistic-daily-update.input';

@ArgsType()
export class UpsertOneStatisticDailyArgs {

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:false})
    @Type(() => StatisticDailyWhereUniqueInput)
    where!: StatisticDailyWhereUniqueInput;

    @Field(() => StatisticDailyCreateInput, {nullable:false})
    @Type(() => StatisticDailyCreateInput)
    create!: StatisticDailyCreateInput;

    @Field(() => StatisticDailyUpdateInput, {nullable:false})
    @Type(() => StatisticDailyUpdateInput)
    update!: StatisticDailyUpdateInput;
}
