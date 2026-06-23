import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereInput } from '../statistic-daily/statistic-daily-where.input';
import { Type } from 'class-transformer';
import { StatisticDailyOrderByWithRelationInput } from '../statistic-daily/statistic-daily-order-by-with-relation.input';
import { StatisticDailyWhereUniqueInput } from '../statistic-daily/statistic-daily-where-unique.input';
import { Int } from '@nestjs/graphql';
import { StatisticDailyScalarFieldEnum } from '../statistic-daily/statistic-daily-scalar-field.enum';

@ArgsType()
export class FindFirstStatisticDailyOrThrowArgs {

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    @Type(() => StatisticDailyWhereInput)
    where?: StatisticDailyWhereInput;

    @Field(() => [StatisticDailyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<StatisticDailyOrderByWithRelationInput>;

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:true})
    cursor?: StatisticDailyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [StatisticDailyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof StatisticDailyScalarFieldEnum>;
}
