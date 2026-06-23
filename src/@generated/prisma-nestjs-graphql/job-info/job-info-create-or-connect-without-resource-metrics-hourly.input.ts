import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsHourlyInput } from './job-info-create-without-resource-metrics-hourly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceMetricsHourlyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsHourlyInput)
    create!: JobInfoCreateWithoutResourceMetricsHourlyInput;
}
