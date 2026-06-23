import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeCreateWithoutJobInfoInput } from './cost-monthly-by-resource-type-create-without-job-info.input';

@InputType()
export class CostMonthlyByResourceTypeCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    where!: CostMonthlyByResourceTypeWhereUniqueInput;

    @Field(() => CostMonthlyByResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeCreateWithoutJobInfoInput)
    create!: CostMonthlyByResourceTypeCreateWithoutJobInfoInput;
}
