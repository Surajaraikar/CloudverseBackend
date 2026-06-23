import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeUpdateWithoutJobInfoInput } from './cost-daily-by-resource-type-update-without-job-info.input';

@InputType()
export class CostDailyByResourceTypeUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => CostDailyByResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateWithoutJobInfoInput)
    data!: CostDailyByResourceTypeUpdateWithoutJobInfoInput;
}
