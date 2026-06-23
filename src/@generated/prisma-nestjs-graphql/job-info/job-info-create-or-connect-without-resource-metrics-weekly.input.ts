import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsWeeklyInput } from './job-info-create-without-resource-metrics-weekly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsWeeklyInput)
    create!: JobInfoCreateWithoutResourceMetricsWeeklyInput;
}
