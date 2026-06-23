import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByZoneInput } from './job-info-create-without-cost-weekly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput } from './job-info-create-or-connect-without-cost-weekly-by-zone.input';
import { JobInfoUpsertWithoutCostWeeklyByZoneInput } from './job-info-upsert-without-cost-weekly-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostWeeklyByZoneInput } from './job-info-update-without-cost-weekly-by-zone.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostWeeklyByZoneNestedInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByZoneInput)
    create?: JobInfoCreateWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoUpsertWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostWeeklyByZoneInput)
    upsert?: JobInfoUpsertWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByZoneInput)
    update?: JobInfoUpdateWithoutCostWeeklyByZoneInput;
}
