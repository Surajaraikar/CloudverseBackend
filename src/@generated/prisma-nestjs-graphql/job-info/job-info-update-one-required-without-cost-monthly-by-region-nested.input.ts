import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByRegionInput } from './job-info-create-without-cost-monthly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput } from './job-info-create-or-connect-without-cost-monthly-by-region.input';
import { JobInfoUpsertWithoutCostMonthlyByRegionInput } from './job-info-upsert-without-cost-monthly-by-region.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyByRegionInput } from './job-info-update-without-cost-monthly-by-region.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyByRegionNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByRegionInput)
    create?: JobInfoCreateWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyByRegionInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByRegionInput)
    update?: JobInfoUpdateWithoutCostMonthlyByRegionInput;
}
