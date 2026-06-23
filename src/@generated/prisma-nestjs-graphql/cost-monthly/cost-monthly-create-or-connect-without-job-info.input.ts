import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyCreateWithoutJobInfoInput } from './cost-monthly-create-without-job-info.input';

@InputType()
export class CostMonthlyCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;

    @Field(() => CostMonthlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyCreateWithoutJobInfoInput)
    create!: CostMonthlyCreateWithoutJobInfoInput;
}
