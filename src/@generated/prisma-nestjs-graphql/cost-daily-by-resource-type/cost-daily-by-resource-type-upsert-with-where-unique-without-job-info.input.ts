import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeUpdateWithoutJobInfoInput } from './cost-daily-by-resource-type-update-without-job-info.input';
import { CostDailyByResourceTypeCreateWithoutJobInfoInput } from './cost-daily-by-resource-type-create-without-job-info.input';

@InputType()
export class CostDailyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => CostDailyByResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateWithoutJobInfoInput)
    update!: CostDailyByResourceTypeUpdateWithoutJobInfoInput;

    @Field(() => CostDailyByResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateWithoutJobInfoInput)
    create!: CostDailyByResourceTypeCreateWithoutJobInfoInput;
}
