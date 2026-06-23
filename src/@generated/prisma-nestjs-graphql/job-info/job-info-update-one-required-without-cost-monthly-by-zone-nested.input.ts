import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByZoneInput } from './job-info-create-without-cost-monthly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput } from './job-info-create-or-connect-without-cost-monthly-by-zone.input';
import { JobInfoUpsertWithoutCostMonthlyByZoneInput } from './job-info-upsert-without-cost-monthly-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyByZoneInput } from './job-info-update-without-cost-monthly-by-zone.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyByZoneNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByZoneInput)
    create?: JobInfoCreateWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyByZoneInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByZoneInput)
    update?: JobInfoUpdateWithoutCostMonthlyByZoneInput;
}
