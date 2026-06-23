import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeUpdateWithoutJobInfoInput } from './cost-weekly-by-resource-type-update-without-job-info.input';

@InputType()
export class CostWeeklyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;

    @Field(() => CostWeeklyByResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateWithoutJobInfoInput)
    data!: CostWeeklyByResourceTypeUpdateWithoutJobInfoInput;
}
