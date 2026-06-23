import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByZoneInput } from './job-info-create-without-cost-daily-by-zone.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostDailyByZoneInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostDailyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByZoneInput)
    create!: JobInfoCreateWithoutCostDailyByZoneInput;
}
