import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsDailyInput } from './job-info-create-without-resource-metrics-daily.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceMetricsDailyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsDailyInput)
    create!: JobInfoCreateWithoutResourceMetricsDailyInput;
}
