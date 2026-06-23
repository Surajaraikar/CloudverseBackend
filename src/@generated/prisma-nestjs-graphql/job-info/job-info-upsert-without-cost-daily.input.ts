import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostDailyInput } from './job-info-update-without-cost-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyInput } from './job-info-create-without-cost-daily.input';

@InputType()
export class JobInfoUpsertWithoutCostDailyInput {

    @Field(() => JobInfoUpdateWithoutCostDailyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostDailyInput)
    update!: JobInfoUpdateWithoutCostDailyInput;

    @Field(() => JobInfoCreateWithoutCostDailyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyInput)
    create!: JobInfoCreateWithoutCostDailyInput;
}
