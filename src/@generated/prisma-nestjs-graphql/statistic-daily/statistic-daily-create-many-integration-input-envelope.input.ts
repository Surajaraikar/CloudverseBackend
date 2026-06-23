import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyCreateManyIntegrationInput } from './statistic-daily-create-many-integration.input';
import { Type } from 'class-transformer';

@InputType()
export class StatisticDailyCreateManyIntegrationInputEnvelope {

    @Field(() => [StatisticDailyCreateManyIntegrationInput], {nullable:false})
    @Type(() => StatisticDailyCreateManyIntegrationInput)
    data!: Array<StatisticDailyCreateManyIntegrationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
