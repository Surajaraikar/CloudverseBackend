import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByRegionInput } from './job-info-create-without-cost-monthly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput } from './job-info-create-or-connect-without-cost-monthly-by-region.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyByRegionInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByRegionInput)
    create?: JobInfoCreateWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
