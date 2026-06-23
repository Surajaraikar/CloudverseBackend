import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetricsMonthlyInput } from './job-info-create-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput } from './job-info-create-or-connect-without-resource-metrics-monthly.input';
import { JobInfoUpsertWithoutResourceMetricsMonthlyInput } from './job-info-upsert-without-resource-metrics-monthly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutResourceMetricsMonthlyInput } from './job-info-update-without-resource-metrics-monthly.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutResourceMetricsMonthlyNestedInput {

    @Field(() => JobInfoCreateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetricsMonthlyInput)
    create?: JobInfoCreateWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoUpsertWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutResourceMetricsMonthlyInput)
    upsert?: JobInfoUpsertWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutResourceMetricsMonthlyInput)
    update?: JobInfoUpdateWithoutResourceMetricsMonthlyInput;
}
