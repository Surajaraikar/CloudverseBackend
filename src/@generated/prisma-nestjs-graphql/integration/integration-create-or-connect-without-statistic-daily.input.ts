import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Type } from 'class-transformer';
import { IntegrationCreateWithoutStatisticDailyInput } from './integration-create-without-statistic-daily.input';

@InputType()
export class IntegrationCreateOrConnectWithoutStatisticDailyInput {

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;

    @Field(() => IntegrationCreateWithoutStatisticDailyInput, {nullable:false})
    @Type(() => IntegrationCreateWithoutStatisticDailyInput)
    create!: IntegrationCreateWithoutStatisticDailyInput;
}
