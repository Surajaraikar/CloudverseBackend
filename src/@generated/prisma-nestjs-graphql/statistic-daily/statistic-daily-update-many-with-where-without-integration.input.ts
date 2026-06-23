import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticDailyScalarWhereInput } from './statistic-daily-scalar-where.input';
import { Type } from 'class-transformer';
import { StatisticDailyUpdateManyMutationInput } from './statistic-daily-update-many-mutation.input';

@InputType()
export class StatisticDailyUpdateManyWithWhereWithoutIntegrationInput {

    @Field(() => StatisticDailyScalarWhereInput, {nullable:false})
    @Type(() => StatisticDailyScalarWhereInput)
    where!: StatisticDailyScalarWhereInput;

    @Field(() => StatisticDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => StatisticDailyUpdateManyMutationInput)
    data!: StatisticDailyUpdateManyMutationInput;
}
