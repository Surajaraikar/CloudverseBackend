import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyInput } from './job-info-update-without-cost-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyInput } from './job-info-create-without-cost-monthly.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyInput)
    update!: JobInfoUpdateWithoutCostMonthlyInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyInput)
    create!: JobInfoCreateWithoutCostMonthlyInput;
}
