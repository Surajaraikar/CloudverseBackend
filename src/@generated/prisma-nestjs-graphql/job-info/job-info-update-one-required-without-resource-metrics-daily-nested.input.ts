import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsDailyInput } from './job-info-create-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsDailyInput } from './job-info-create-or-connect-without-resource-metrics-daily.input';
import { JobInfoUpsertWithoutResourceMetricsDailyInput } from './job-info-upsert-without-resource-metrics-daily.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutResourceMetricsDailyInput } from './job-info-update-without-resource-metrics-daily.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutResourceMetricsDailyNestedInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsDailyInput)
    create?: JobInfoCreateWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsDailyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoUpsertWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutResourceMetricsDailyInput)
    upsert?: JobInfoUpsertWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutResourceMetricsDailyInput)
    update?: JobInfoUpdateWithoutResourceMetricsDailyInput;
}
