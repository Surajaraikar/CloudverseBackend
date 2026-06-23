import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyByRegionInput } from './job-info-create-without-cost-daily-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyByRegionInput } from './job-info-create-or-connect-without-cost-daily-by-region.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostDailyByRegionInput {

    @Field(() => JobInfoCreateWithoutCostDailyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyByRegionInput)
    create?: JobInfoCreateWithoutCostDailyByRegionInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyByRegionInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyByRegionInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
