import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeUpdateWithoutJobInfoInput } from './cost-monthly-by-resource-type-update-without-job-info.input';

@InputType()
export class CostMonthlyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    where!: CostMonthlyByResourceTypeWhereUniqueInput;

    @Field(() => CostMonthlyByResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeUpdateWithoutJobInfoInput)
    data!: CostMonthlyByResourceTypeUpdateWithoutJobInfoInput;
}
