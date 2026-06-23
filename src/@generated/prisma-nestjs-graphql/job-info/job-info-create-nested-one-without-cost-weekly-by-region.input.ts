import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByRegionInput } from './job-info-create-without-cost-weekly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput } from './job-info-create-or-connect-without-cost-weekly-by-region.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostWeeklyByRegionInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByRegionInput)
    create?: JobInfoCreateWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
