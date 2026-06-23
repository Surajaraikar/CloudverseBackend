import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { StatisticDailyUQ_integrationId_date_typeCompoundUniqueInput } from './statistic-daily-uq-integration-id-date-type-compound-unique.input';

@InputType()
export class StatisticDailyWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => StatisticDailyUQ_integrationId_date_typeCompoundUniqueInput, {nullable:true})
    UQ_integrationId_date_type?: StatisticDailyUQ_integrationId_date_typeCompoundUniqueInput;
}
