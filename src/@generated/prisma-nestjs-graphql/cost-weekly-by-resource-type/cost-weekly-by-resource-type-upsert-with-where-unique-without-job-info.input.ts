import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeUpdateWithoutJobInfoInput } from './cost-weekly-by-resource-type-update-without-job-info.input';
import { CostWeeklyByResourceTypeCreateWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-without-job-info.input';

@InputType()
export class CostWeeklyByResourceTypeUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;

    @Field(() => CostWeeklyByResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateWithoutJobInfoInput)
    update!: CostWeeklyByResourceTypeUpdateWithoutJobInfoInput;

    @Field(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput)
    create!: CostWeeklyByResourceTypeCreateWithoutJobInfoInput;
}
