import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyByResourceTypeInput } from './job-info-update-without-cost-monthly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByResourceTypeInput } from './job-info-create-without-cost-monthly-by-resource-type.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyByResourceTypeInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByResourceTypeInput)
    update!: JobInfoUpdateWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostMonthlyByResourceTypeInput;
}
