import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyCreateInput } from './statistic-daily-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneStatisticDailyArgs {

    @Field(() => StatisticDailyCreateInput, {nullable:false})
    @Type(() => StatisticDailyCreateInput)
    @ValidateNested()
    data!: StatisticDailyCreateInput;
}
