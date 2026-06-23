import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionUpdateInput } from './cost-monthly-by-region-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByRegionUpdateInput)
    data!: CostMonthlyByRegionUpdateInput;

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    where!: CostMonthlyByRegionWhereUniqueInput;
}
