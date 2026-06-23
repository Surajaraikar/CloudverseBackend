import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionCreateWithoutJobInfoInput } from './cost-monthly-by-region-create-without-job-info.input';

@InputType()
export class CostMonthlyByRegionCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    where!: CostMonthlyByRegionWhereUniqueInput;

    @Field(() => CostMonthlyByRegionCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByRegionCreateWithoutJobInfoInput)
    create!: CostMonthlyByRegionCreateWithoutJobInfoInput;
}
