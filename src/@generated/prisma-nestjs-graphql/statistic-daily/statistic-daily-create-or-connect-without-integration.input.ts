import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';
import { Type } from 'class-transformer';
import { StatisticDailyCreateWithoutIntegrationInput } from './statistic-daily-create-without-integration.input';

@InputType()
export class StatisticDailyCreateOrConnectWithoutIntegrationInput {

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:false})
    @Type(() => StatisticDailyWhereUniqueInput)
    where!: StatisticDailyWhereUniqueInput;

    @Field(() => StatisticDailyCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => StatisticDailyCreateWithoutIntegrationInput)
    create!: StatisticDailyCreateWithoutIntegrationInput;
}
