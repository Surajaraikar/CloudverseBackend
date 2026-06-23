import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereUniqueInput } from './cost-monthly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionCreateInput } from './cost-monthly-by-region-create.input';
import { CostMonthlyByRegionUpdateInput } from './cost-monthly-by-region-update.input';

@ArgsType()
export class UpsertOneCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByRegionWhereUniqueInput)
    where!: CostMonthlyByRegionWhereUniqueInput;

    @Field(() => CostMonthlyByRegionCreateInput, {nullable:false})
    @Type(() => CostMonthlyByRegionCreateInput)
    create!: CostMonthlyByRegionCreateInput;

    @Field(() => CostMonthlyByRegionUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByRegionUpdateInput)
    update!: CostMonthlyByRegionUpdateInput;
}
