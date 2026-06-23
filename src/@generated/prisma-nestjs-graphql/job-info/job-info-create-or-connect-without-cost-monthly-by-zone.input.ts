import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByZoneInput } from './job-info-create-without-cost-monthly-by-zone.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByZoneInput)
    create!: JobInfoCreateWithoutCostMonthlyByZoneInput;
}
