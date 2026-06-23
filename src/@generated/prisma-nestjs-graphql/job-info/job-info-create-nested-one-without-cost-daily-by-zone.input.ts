import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyByZoneInput } from './job-info-create-without-cost-daily-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyByZoneInput } from './job-info-create-or-connect-without-cost-daily-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostDailyByZoneInput {

    @Field(() => JobInfoCreateWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyByZoneInput)
    create?: JobInfoCreateWithoutCostDailyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
