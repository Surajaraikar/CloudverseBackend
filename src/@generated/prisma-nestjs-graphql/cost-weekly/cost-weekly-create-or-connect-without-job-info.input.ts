import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyCreateWithoutJobInfoInput } from './cost-weekly-create-without-job-info.input';

@InputType()
export class CostWeeklyCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;

    @Field(() => CostWeeklyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyCreateWithoutJobInfoInput)
    create!: CostWeeklyCreateWithoutJobInfoInput;
}
