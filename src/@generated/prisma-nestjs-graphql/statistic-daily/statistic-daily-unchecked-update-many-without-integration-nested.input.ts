import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyCreateWithoutIntegrationInput } from './statistic-daily-create-without-integration.input';
import { Type } from 'class-transformer';
import { StatisticDailyCreateOrConnectWithoutIntegrationInput } from './statistic-daily-create-or-connect-without-integration.input';
import { StatisticDailyUpsertWithWhereUniqueWithoutIntegrationInput } from './statistic-daily-upsert-with-where-unique-without-integration.input';
import { StatisticDailyCreateManyIntegrationInputEnvelope } from './statistic-daily-create-many-integration-input-envelope.input';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';
import { StatisticDailyUpdateWithWhereUniqueWithoutIntegrationInput } from './statistic-daily-update-with-where-unique-without-integration.input';
import { StatisticDailyUpdateManyWithWhereWithoutIntegrationInput } from './statistic-daily-update-many-with-where-without-integration.input';
import { StatisticDailyScalarWhereInput } from './statistic-daily-scalar-where.input';

@InputType()
export class StatisticDailyUncheckedUpdateManyWithoutIntegrationNestedInput {

    @Field(() => [StatisticDailyCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyCreateWithoutIntegrationInput)
    create?: Array<StatisticDailyCreateWithoutIntegrationInput>;

    @Field(() => [StatisticDailyCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<StatisticDailyCreateOrConnectWithoutIntegrationInput>;

    @Field(() => [StatisticDailyUpsertWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyUpsertWithWhereUniqueWithoutIntegrationInput)
    upsert?: Array<StatisticDailyUpsertWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => StatisticDailyCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => StatisticDailyCreateManyIntegrationInputEnvelope)
    createMany?: StatisticDailyCreateManyIntegrationInputEnvelope;

    @Field(() => [StatisticDailyWhereUniqueInput], {nullable:true})
    @Type(() => StatisticDailyWhereUniqueInput)
    set?: Array<StatisticDailyWhereUniqueInput>;

    @Field(() => [StatisticDailyWhereUniqueInput], {nullable:true})
    @Type(() => StatisticDailyWhereUniqueInput)
    disconnect?: Array<StatisticDailyWhereUniqueInput>;

    @Field(() => [StatisticDailyWhereUniqueInput], {nullable:true})
    @Type(() => StatisticDailyWhereUniqueInput)
    delete?: Array<StatisticDailyWhereUniqueInput>;

    @Field(() => [StatisticDailyWhereUniqueInput], {nullable:true})
    @Type(() => StatisticDailyWhereUniqueInput)
    connect?: Array<StatisticDailyWhereUniqueInput>;

    @Field(() => [StatisticDailyUpdateWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyUpdateWithWhereUniqueWithoutIntegrationInput)
    update?: Array<StatisticDailyUpdateWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => [StatisticDailyUpdateManyWithWhereWithoutIntegrationInput], {nullable:true})
    @Type(() => StatisticDailyUpdateManyWithWhereWithoutIntegrationInput)
    updateMany?: Array<StatisticDailyUpdateManyWithWhereWithoutIntegrationInput>;

    @Field(() => [StatisticDailyScalarWhereInput], {nullable:true})
    @Type(() => StatisticDailyScalarWhereInput)
    deleteMany?: Array<StatisticDailyScalarWhereInput>;
}
