import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyUpdateWithoutJobInfoInput } from './cost-monthly-update-without-job-info.input';
import { CostMonthlyCreateWithoutJobInfoInput } from './cost-monthly-create-without-job-info.input';

@InputType()
export class CostMonthlyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;

    @Field(() => CostMonthlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyUpdateWithoutJobInfoInput)
    update!: CostMonthlyUpdateWithoutJobInfoInput;

    @Field(() => CostMonthlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyCreateWithoutJobInfoInput)
    create!: CostMonthlyCreateWithoutJobInfoInput;
}
