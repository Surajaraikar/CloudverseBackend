import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsHourlyInput } from './job-info-create-without-resource-metrics-hourly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsHourlyInput } from './job-info-create-or-connect-without-resource-metrics-hourly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceMetricsHourlyInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsHourlyInput)
    create?: JobInfoCreateWithoutResourceMetricsHourlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsHourlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsHourlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
