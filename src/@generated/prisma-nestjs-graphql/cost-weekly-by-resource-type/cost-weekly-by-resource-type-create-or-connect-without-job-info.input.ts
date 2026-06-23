import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeCreateWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-without-job-info.input';

@InputType()
export class CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;

    @Field(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput)
    create!: CostWeeklyByResourceTypeCreateWithoutJobInfoInput;
}
