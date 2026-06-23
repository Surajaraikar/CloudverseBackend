import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereUniqueInput } from '../statistic-daily/statistic-daily-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueStatisticDailyOrThrowArgs {

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:false})
    @Type(() => StatisticDailyWhereUniqueInput)
    where!: StatisticDailyWhereUniqueInput;
}
