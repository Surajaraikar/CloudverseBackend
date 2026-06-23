import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByZoneInput } from './job-info-create-without-cost-weekly-by-zone.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByZoneInput)
    create!: JobInfoCreateWithoutCostWeeklyByZoneInput;
}
