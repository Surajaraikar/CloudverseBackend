import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByRegionInput } from './job-info-create-without-cost-weekly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput } from './job-info-create-or-connect-without-cost-weekly-by-region.input';
import { JobInfoUpsertWithoutCostWeeklyByRegionInput } from './job-info-upsert-without-cost-weekly-by-region.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostWeeklyByRegionInput } from './job-info-update-without-cost-weekly-by-region.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostWeeklyByRegionNestedInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByRegionInput)
    create?: JobInfoCreateWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoUpsertWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostWeeklyByRegionInput)
    upsert?: JobInfoUpsertWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostWeeklyByRegionInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByRegionInput)
    update?: JobInfoUpdateWithoutCostWeeklyByRegionInput;
}
