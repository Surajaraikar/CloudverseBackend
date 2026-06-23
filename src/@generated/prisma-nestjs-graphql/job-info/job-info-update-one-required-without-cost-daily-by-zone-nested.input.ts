import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyByZoneInput } from './job-info-create-without-cost-daily-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyByZoneInput } from './job-info-create-or-connect-without-cost-daily-by-zone.input';
import { JobInfoUpsertWithoutCostDailyByZoneInput } from './job-info-upsert-without-cost-daily-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostDailyByZoneInput } from './job-info-update-without-cost-daily-by-zone.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostDailyByZoneNestedInput {

    @Field(() => JobInfoCreateWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyByZoneInput)
    create?: JobInfoCreateWithoutCostDailyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyByZoneInput;

    @Field(() => JobInfoUpsertWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostDailyByZoneInput)
    upsert?: JobInfoUpsertWithoutCostDailyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostDailyByZoneInput)
    update?: JobInfoUpdateWithoutCostDailyByZoneInput;
}
