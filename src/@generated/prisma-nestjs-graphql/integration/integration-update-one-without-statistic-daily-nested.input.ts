import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationCreateWithoutStatisticDailyInput } from './integration-create-without-statistic-daily.input';
import { Type } from 'class-transformer';
import { IntegrationCreateOrConnectWithoutStatisticDailyInput } from './integration-create-or-connect-without-statistic-daily.input';
import { IntegrationUpsertWithoutStatisticDailyInput } from './integration-upsert-without-statistic-daily.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { IntegrationUpdateWithoutStatisticDailyInput } from './integration-update-without-statistic-daily.input';

@InputType()
export class IntegrationUpdateOneWithoutStatisticDailyNestedInput {

    @Field(() => IntegrationCreateWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationCreateWithoutStatisticDailyInput)
    create?: IntegrationCreateWithoutStatisticDailyInput;

    @Field(() => IntegrationCreateOrConnectWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationCreateOrConnectWithoutStatisticDailyInput)
    connectOrCreate?: IntegrationCreateOrConnectWithoutStatisticDailyInput;

    @Field(() => IntegrationUpsertWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationUpsertWithoutStatisticDailyInput)
    upsert?: IntegrationUpsertWithoutStatisticDailyInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    @Type(() => IntegrationWhereUniqueInput)
    connect?: IntegrationWhereUniqueInput;

    @Field(() => IntegrationUpdateWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationUpdateWithoutStatisticDailyInput)
    update?: IntegrationUpdateWithoutStatisticDailyInput;
}
