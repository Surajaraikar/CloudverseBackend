import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyUpdateInput } from './statistic-daily-update.input';
import { Type } from 'class-transformer';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';

@ArgsType()
export class UpdateOneStatisticDailyArgs {

    @Field(() => StatisticDailyUpdateInput, {nullable:false})
    @Type(() => StatisticDailyUpdateInput)
    data!: StatisticDailyUpdateInput;

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:false})
    @Type(() => StatisticDailyWhereUniqueInput)
    where!: StatisticDailyWhereUniqueInput;
}
