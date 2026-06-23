import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsMonthlyInput } from './job-info-create-without-resource-metrics-monthly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsMonthlyInput)
    create!: JobInfoCreateWithoutResourceMetricsMonthlyInput;
}
