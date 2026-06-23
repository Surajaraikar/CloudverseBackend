import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsWeeklyInput } from './job-info-create-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput } from './job-info-create-or-connect-without-resource-metrics-weekly.input';
import { JobInfoUpsertWithoutResourceMetricsWeeklyInput } from './job-info-upsert-without-resource-metrics-weekly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutResourceMetricsWeeklyInput } from './job-info-update-without-resource-metrics-weekly.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutResourceMetricsWeeklyNestedInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsWeeklyInput)
    create?: JobInfoCreateWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoUpsertWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutResourceMetricsWeeklyInput)
    upsert?: JobInfoUpsertWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutResourceMetricsWeeklyInput)
    update?: JobInfoUpdateWithoutResourceMetricsWeeklyInput;
}
