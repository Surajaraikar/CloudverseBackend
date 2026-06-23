import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';
import { Type } from 'class-transformer';
import { StatisticDailyUpdateWithoutIntegrationInput } from './statistic-daily-update-without-integration.input';
import { StatisticDailyCreateWithoutIntegrationInput } from './statistic-daily-create-without-integration.input';

@InputType()
export class StatisticDailyUpsertWithWhereUniqueWithoutIntegrationInput {

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:false})
    @Type(() => StatisticDailyWhereUniqueInput)
    where!: StatisticDailyWhereUniqueInput;

    @Field(() => StatisticDailyUpdateWithoutIntegrationInput, {nullable:false})
    @Type(() => StatisticDailyUpdateWithoutIntegrationInput)
    update!: StatisticDailyUpdateWithoutIntegrationInput;

    @Field(() => StatisticDailyCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => StatisticDailyCreateWithoutIntegrationInput)
    create!: StatisticDailyCreateWithoutIntegrationInput;
}
