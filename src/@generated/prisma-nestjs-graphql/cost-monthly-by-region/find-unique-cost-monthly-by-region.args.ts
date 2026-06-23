import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    where!: CostMonthlyByRegionWhereUniqueInput;
}
