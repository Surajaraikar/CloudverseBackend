import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByRegionInput } from './job-info-create-without-cost-monthly-by-region.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyByRegionInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByRegionInput)
    create!: JobInfoCreateWithoutCostMonthlyByRegionInput;
}
