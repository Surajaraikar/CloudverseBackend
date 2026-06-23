import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByZoneInput } from './job-info-create-without-cost-weekly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput } from './job-info-create-or-connect-without-cost-weekly-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostWeeklyByZoneInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByZoneInput)
    create?: JobInfoCreateWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
