import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyUpdateWithoutJobInfoInput } from './cost-weekly-update-without-job-info.input';
import { CostWeeklyCreateWithoutJobInfoInput } from './cost-weekly-create-without-job-info.input';

@InputType()
export class CostWeeklyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;

    @Field(() => CostWeeklyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyUpdateWithoutJobInfoInput)
    update!: CostWeeklyUpdateWithoutJobInfoInput;

    @Field(() => CostWeeklyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyCreateWithoutJobInfoInput)
    create!: CostWeeklyCreateWithoutJobInfoInput;
}
