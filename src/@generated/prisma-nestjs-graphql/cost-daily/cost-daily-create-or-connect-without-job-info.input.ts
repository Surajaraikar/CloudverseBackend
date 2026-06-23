import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyCreateWithoutJobInfoInput } from './cost-daily-create-without-job-info.input';

@InputType()
export class CostDailyCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostDailyWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyWhereUniqueInput)
    where!: CostDailyWhereUniqueInput;

    @Field(() => CostDailyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyCreateWithoutJobInfoInput)
    create!: CostDailyCreateWithoutJobInfoInput;
}
