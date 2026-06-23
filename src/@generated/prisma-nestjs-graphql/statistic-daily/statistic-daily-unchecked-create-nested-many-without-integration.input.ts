import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyCreateWithoutIntegrationInput } from './statistic-daily-create-without-integration.input';
import { Type } from 'class-transformer';
import { StatisticDailyCreateOrConnectWithoutIntegrationInput } from './statistic-daily-create-or-connect-without-integration.input';
import { StatisticDailyCreateManyIntegrationInputEnvelope } from './statistic-daily-create-many-integration-input-envelope.input';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';

@InputType()
export class StatisticDailyUncheckedCreateNestedManyWithoutIntegrationInput {

    @Field(() => [StatisticDailyCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyCreateWithoutIntegrationInput)
    create?: Array<StatisticDailyCreateWithoutIntegrationInput>;

    @Field(() => [StatisticDailyCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<StatisticDailyCreateOrConnectWithoutIntegrationInput>;

    @Field(() => StatisticDailyCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => StatisticDailyCreateManyIntegrationInputEnvelope)
    createMany?: StatisticDailyCreateManyIntegrationInputEnvelope;

    @Field(() => [StatisticDailyWhereUniqueInput], {nullable:true})
    @Type(() => StatisticDailyWhereUniqueInput)
    connect?: Array<StatisticDailyWhereUniqueInput>;
}
