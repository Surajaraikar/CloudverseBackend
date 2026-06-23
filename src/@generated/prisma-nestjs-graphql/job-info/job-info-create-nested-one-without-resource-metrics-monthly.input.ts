import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsMonthlyInput } from './job-info-create-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput } from './job-info-create-or-connect-without-resource-metrics-monthly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceMetricsMonthlyInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsMonthlyInput)
    create?: JobInfoCreateWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
