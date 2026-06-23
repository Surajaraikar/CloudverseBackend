import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByZoneInput } from './job-info-create-without-cost-monthly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput } from './job-info-create-or-connect-without-cost-monthly-by-zone.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyByZoneInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByZoneInput)
    create?: JobInfoCreateWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
