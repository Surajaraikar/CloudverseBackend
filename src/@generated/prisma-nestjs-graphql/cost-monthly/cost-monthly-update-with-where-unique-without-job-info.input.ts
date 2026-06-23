import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyUpdateWithoutJobInfoInput } from './cost-monthly-update-without-job-info.input';

@InputType()
export class CostMonthlyUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;

    @Field(() => CostMonthlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyUpdateWithoutJobInfoInput)
    data!: CostMonthlyUpdateWithoutJobInfoInput;
}
