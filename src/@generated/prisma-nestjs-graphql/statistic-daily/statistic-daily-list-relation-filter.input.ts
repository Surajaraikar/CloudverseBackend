import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyWhereInput } from './statistic-daily-where.input';

@InputType()
export class StatisticDailyListRelationFilter {

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    every?: StatisticDailyWhereInput;

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    some?: StatisticDailyWhereInput;

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    none?: StatisticDailyWhereInput;
}
