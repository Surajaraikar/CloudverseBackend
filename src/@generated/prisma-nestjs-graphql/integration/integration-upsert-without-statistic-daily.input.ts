import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationUpdateWithoutStatisticDailyInput } from './integration-update-without-statistic-daily.input';
import { Type } from 'class-transformer';
import { IntegrationCreateWithoutStatisticDailyInput } from './integration-create-without-statistic-daily.input';

@InputType()
export class IntegrationUpsertWithoutStatisticDailyInput {

    @Field(() => IntegrationUpdateWithoutStatisticDailyInput, {nullable:false})
    @Type(() => IntegrationUpdateWithoutStatisticDailyInput)
    update!: IntegrationUpdateWithoutStatisticDailyInput;

    @Field(() => IntegrationCreateWithoutStatisticDailyInput, {nullable:false})
    @Type(() => IntegrationCreateWithoutStatisticDailyInput)
    create!: IntegrationCreateWithoutStatisticDailyInput;
}
