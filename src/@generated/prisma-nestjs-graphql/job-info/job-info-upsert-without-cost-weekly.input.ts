import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostWeeklyInput } from './job-info-update-without-cost-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyInput } from './job-info-create-without-cost-weekly.input';

@InputType()
export class JobInfoUpsertWithoutCostWeeklyInput {

    @Field(() => JobInfoUpdateWithoutCostWeeklyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostWeeklyInput)
    update!: JobInfoUpdateWithoutCostWeeklyInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyInput)
    create!: JobInfoCreateWithoutCostWeeklyInput;
}
