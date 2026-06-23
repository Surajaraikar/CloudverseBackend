import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationCreateWithoutStatisticDailyInput } from './integration-create-without-statistic-daily.input';
import { Type } from 'class-transformer';
import { IntegrationCreateOrConnectWithoutStatisticDailyInput } from './integration-create-or-connect-without-statistic-daily.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';

@InputType()
export class IntegrationCreateNestedOneWithoutStatisticDailyInput {

    @Field(() => IntegrationCreateWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationCreateWithoutStatisticDailyInput)
    create?: IntegrationCreateWithoutStatisticDailyInput;

    @Field(() => IntegrationCreateOrConnectWithoutStatisticDailyInput, {nullable:true})
    @Type(() => IntegrationCreateOrConnectWithoutStatisticDailyInput)
    connectOrCreate?: IntegrationCreateOrConnectWithoutStatisticDailyInput;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    @Type(() => IntegrationWhereUniqueInput)
    connect?: IntegrationWhereUniqueInput;
}
