import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyUpdateWithoutJobInfoInput } from './cost-daily-update-without-job-info.input';
import { CostDailyCreateWithoutJobInfoInput } from './cost-daily-create-without-job-info.input';

@InputType()
export class CostDailyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyWhereUniqueInput)
    where!: CostDailyWhereUniqueInput;

    @Field(() => CostDailyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyUpdateWithoutJobInfoInput)
    update!: CostDailyUpdateWithoutJobInfoInput;

    @Field(() => CostDailyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyCreateWithoutJobInfoInput)
    create!: CostDailyCreateWithoutJobInfoInput;
}
