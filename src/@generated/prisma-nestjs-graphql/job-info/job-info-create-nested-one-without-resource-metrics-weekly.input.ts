import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsWeeklyInput } from './job-info-create-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput } from './job-info-create-or-connect-without-resource-metrics-weekly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceMetricsWeeklyInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsWeeklyInput)
    create?: JobInfoCreateWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
