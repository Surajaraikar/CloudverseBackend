import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyUpdateManyMutationInput } from './statistic-daily-update-many-mutation.input';
import { Type } from 'class-transformer';
import { StatisticDailyWhereInput } from './statistic-daily-where.input';

@ArgsType()
export class UpdateManyStatisticDailyArgs {

    @Field(() => StatisticDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => StatisticDailyUpdateManyMutationInput)
    data!: StatisticDailyUpdateManyMutationInput;

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    @Type(() => StatisticDailyWhereInput)
    where?: StatisticDailyWhereInput;
}
