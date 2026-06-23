import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyCreateManyInput } from './statistic-daily-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyStatisticDailyArgs {

    @Field(() => [StatisticDailyCreateManyInput], {nullable:false})
    @Type(() => StatisticDailyCreateManyInput)
    data!: Array<StatisticDailyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
