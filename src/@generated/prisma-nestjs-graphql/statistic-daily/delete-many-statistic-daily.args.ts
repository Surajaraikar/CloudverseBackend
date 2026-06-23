import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereInput } from './statistic-daily-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyStatisticDailyArgs {

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    @Type(() => StatisticDailyWhereInput)
    where?: StatisticDailyWhereInput;
}
