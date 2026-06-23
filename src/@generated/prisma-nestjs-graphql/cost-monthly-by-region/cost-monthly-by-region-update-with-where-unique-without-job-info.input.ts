import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionUpdateWithoutJobInfoInput } from './cost-monthly-by-region-update-without-job-info.input';

@InputType()
export class CostMonthlyByRegionUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    where!: CostMonthlyByRegionWhereUniqueInput;

    @Field(() => CostMonthlyByRegionUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByRegionUpdateWithoutJobInfoInput)
    data!: CostMonthlyByRegionUpdateWithoutJobInfoInput;
}
