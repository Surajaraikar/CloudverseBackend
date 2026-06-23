import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyUpdateWithoutJobInfoInput } from './cost-weekly-update-without-job-info.input';

@InputType()
export class CostWeeklyUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;

    @Field(() => CostWeeklyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyUpdateWithoutJobInfoInput)
    data!: CostWeeklyUpdateWithoutJobInfoInput;
}
