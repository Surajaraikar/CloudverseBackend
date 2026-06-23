import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeCreateWithoutJobInfoInput } from './cost-daily-by-resource-type-create-without-job-info.input';

@InputType()
export class CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => CostDailyByResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateWithoutJobInfoInput)
    create!: CostDailyByResourceTypeCreateWithoutJobInfoInput;
}
