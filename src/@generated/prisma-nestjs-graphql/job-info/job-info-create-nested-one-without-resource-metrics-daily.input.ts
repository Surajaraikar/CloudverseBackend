import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsDailyInput } from './job-info-create-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsDailyInput } from './job-info-create-or-connect-without-resource-metrics-daily.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceMetricsDailyInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsDailyInput)
    create?: JobInfoCreateWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsDailyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
